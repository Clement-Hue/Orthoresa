import re

from djangorestframework_camel_case.util import underscore_to_camel, camelize_re
from rest_framework import serializers, exceptions, status
from rest_framework.fields import get_error_detail
from rest_framework.serializers import as_serializer_error
from rest_framework.views import exception_handler
from rest_framework.settings import api_settings
from rest_framework.exceptions import ValidationError
from django.core.exceptions import ValidationError as DjangoValidationError
from django.http import JsonResponse


def create_serializer_class(name, fields):
    return type(name, (serializers.Serializer,), fields)


def inline_serializer(*, fields, data=None, **kwargs):
    serializer_class = create_serializer_class(name='', fields=fields)
    if data is not None:
        return serializer_class(data=data, **kwargs)

    return serializer_class(**kwargs)


class ErrorsFormatter:
    """
    The current formatter gets invalid serializer errors,
    uses DRF standart for code and messaging
    and then parses it to the following format:
    {
        "errors": [
            {
                "message": "Error message",
                "code": "Some code",
                "field": "field_name"
            },
            {
                "message": "Error message",
                "code": "Some code",
                "field": "nested.field_name"
            },
            ...
        ]
    }
    """
    FIELD = 'field'
    MESSAGE = 'message'
    CODE = 'code'
    ERRORS = 'errors'

    def __init__(self, exception):
        self.exception = exception

    def __call__(self):
        if hasattr(self.exception, 'get_full_details'):
            formatted_errors = self._get_response_json_from_drf_errors(
                serializer_errors=self.exception.get_full_details()
            )
        else:
            formatted_errors = self._get_response_json_from_error_message(
                message=str(self.exception))

        return formatted_errors

    def _get_response_json_from_drf_errors(self, serializer_errors=None):
        if serializer_errors is None:
            serializer_errors = {}

        if type(serializer_errors) is list:
            serializer_errors = {
                api_settings.NON_FIELD_ERRORS_KEY: serializer_errors
            }

        list_of_errors = self._get_list_of_errors(
            errors_dict=serializer_errors)

        response_data = {
            self.ERRORS: list_of_errors
        }

        return response_data

    def _get_response_json_from_error_message(self, *, message='', field=None,
                                              code='error'):
        response_data = {
            self.ERRORS: [
                {
                    self.MESSAGE: message,
                    self.CODE: code
                }
            ]
        }

        if field:
            response_data[self.ERRORS][self.FIELD] = field
        return response_data

    def _unpack(self, obj):
        if type(obj) is list and len(obj) == 1:
            return obj[0]

        return obj

    def _get_list_of_errors(self, field_path='', errors_dict=None):
        """
        Error_dict is in the following format:
        {
            'field1': {
                'message': 'some message..'
                'code' 'some code...'
            },
            'field2: ...'
        }
        """
        if errors_dict is None:
            return []

        message_value = errors_dict.get(self.MESSAGE, None)

        # Note: If 'message' is name of a field we don't want to stop the recursion here!
        if message_value is not None and \
                (type(message_value) in {str, exceptions.ErrorDetail}):
            if field_path:
                errors_dict[self.FIELD] = field_path
            return [errors_dict]

        errors_list = []
        for key, value in errors_dict.items():
            key_is_non_field_errors = key == api_settings.NON_FIELD_ERRORS_KEY
            if isinstance(key, str) and "_" in key:  # camelize
                key = re.sub(camelize_re, underscore_to_camel, key)
            if not key_is_non_field_errors:
                new_field_path = '{0}.{1}'.format(
                    field_path, key) if field_path else key
            else:
                new_field_path = field_path

            if type(value) is list:
                current_level_error_list = []
                new_value = value

                for error in new_value:
                    # if the type of field_error is list we need to unpack it
                    field_error = self._unpack(error)

                    if new_field_path:
                        field_error[self.FIELD] = new_field_path

                    current_level_error_list.append(field_error)
            else:
                path = field_path if key_is_non_field_errors else new_field_path

                current_level_error_list = self._get_list_of_errors(
                    field_path=path, errors_dict=value)

            errors_list += current_level_error_list

        return errors_list


def exception_errors_format_handler(exc, context):
    if isinstance(exc, DjangoValidationError):
        exc = ValidationError(detail=as_serializer_error(exc))
    response = exception_handler(exc, context)

    # If unexpected error occurs (server error, etc.)
    if response is None:
        return response
    formatter = ErrorsFormatter(exc)

    response.data = formatter()
    return response


def generate_lockout_response(request, credentials):
    """
    Formate l'erreur de compte bloqué
    """
    response = {"errors": [
        {
            "message": "Votre compte a été bloqué suite à un trop grand nombre de tentatives. \
            Veuillez réessayer dans 15 minutes.",
            "code": "Compte bloqué",
            "field": "email",
        }
    ]}
    return JsonResponse(response, status=status.HTTP_403_FORBIDDEN)


class DynamicFieldsModelSerializer(serializers.ModelSerializer):
    """
    A ModelSerializer that takes an additional `fields` argument that
    controls which fields should be displayed.
    """
    '''
    def to_internal_value(self, data):
        internal = {}
        for field in getattr(self.Meta, "flat_fields", []):
            nested = {}
            for key in self.fields[field].Meta.fields:
                if key in data:
                    nested[key] = data.pop(key)
            internal[field] = nested

        internal = dict(super().to_internal_value(data), **internal)
        return internal
    '''


    def to_representation(self, instance):
        rep = super().to_representation(instance)
        for field in getattr(self.Meta, "flat_fields", []):
            flat = rep.pop(field)
            for key in flat:
                rep[key] = flat[key]
        return rep

    def __init__(self, *args, **kwargs):
        # Don't pass the 'fields' arg up to the superclass
        fields = kwargs.pop('fields', None)

        # Instantiate the superclass normally
        super(DynamicFieldsModelSerializer, self).__init__(*args, **kwargs)

        if fields is not None:
            # Drop any fields that are not specified in the `fields` argument.
            allowed = set(fields)
            existing = set(self.fields)
            for field_name in existing - allowed:
                self.fields.pop(field_name)


    def create(self, validated_data):
        ModelClass = self.Meta.model
        instance = ModelClass(**validated_data)
        instance.clean()
        instance.save()
        return instance


    def update(self, instance, validated_data):
        for attr, value in validated_data.items():
            setattr(instance, attr, value)
        instance.clean()
        instance.save()
        return instance
