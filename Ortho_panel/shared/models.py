import re
from collections import defaultdict

from django.db import models
from django.core.exceptions import ValidationError


class BaseModel(models.Model):
    class Meta:
        abstract = True

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        self._old_values = {}
        self._set_old_values()

    def _set_old_values(self):
        for f in self._meta.fields:
            raw_value = getattr(self, f.attname)
            self._old_values[f.name] = raw_value

    def __setattr__(self, key, value):
        super().__setattr__(key, value)

    def save(self, *args, **kwargs):
        super().save(*args, **kwargs)
        self._set_old_values()

    def clean_fields(self, exclude=None):
        if exclude is None:
            exclude = []
        for f in self._meta.fields:
            if f.name in exclude:
                continue
            clean_func = 'clean_' + f.name
            if callable(getattr(self, clean_func, None)):
                raw_value = getattr(self, f.attname)
                old_value = self._old_values[f.name]
                try:
                    setattr(self, f.name, getattr(self, clean_func)(raw_value, old_value))
                except ValidationError as e:
                    raise ValidationError({f.name: e})

        super().clean_fields(exclude)

    def clean_and_insert(self, **kwargs):
        self.full_clean(**kwargs)
        self.save(force_insert=True)

    def clean_and_save(self, **kwargs):
        self.full_clean(**kwargs)
        self.save()
