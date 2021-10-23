from abc import abstractmethod
from collections import defaultdict

from django.db import models
from django.core.exceptions import ValidationError

from Ortho_panel.core.validators.event_validator import event_validator


class BaseModel(models.Model):
    class Meta:
        abstract = True

    def __init__(self, *args, **kwargs):
        object.__setattr__(self, "_old_values", defaultdict(list))
        super().__init__(*args, **kwargs)

    def __setattr__(self, key, value):
        for f in self._meta.fields:
            if key == f.attname:
                self._old_values[f.name].append(value)
        super().__setattr__(key, value)


    def clean_fields(self, exclude=None):
        if exclude is None:
            exclude = []
        for f in self._meta.fields:
            if f.name in exclude:
                continue
            clean_func = 'clean_' + f.name
            if callable(getattr(self, clean_func, None)):
                raw_value = getattr(self, f.attname)
                old_values = self._old_values[f.name]
                old_value = old_values[-2] if len(old_values) > 1 else None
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


class EventModel(BaseModel):
    class Meta:
        abstract = True
    debut = models.DateTimeField(db_index=True)
    fin = models.DateTimeField(db_index=True)

    @abstractmethod
    def get_owner(self):
        pass

    def clean(self):
        event_validator(self.debut, self.fin, self.get_owner(), self)
