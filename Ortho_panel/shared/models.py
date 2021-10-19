import re
from collections import defaultdict

from django.db import models


class BaseModel(models.Model):
    class Meta:
        abstract = True

    def __init__(self, *args, **kwargs):
        object.__setattr__(self, '_old_values', defaultdict(list)) # This prevents infinite recursion when setting attributes
        super().__init__(*args, **kwargs)

    def __setattr__(self, key, value):
        self._old_values[key].append(value)
        super().__setattr__(key, value)

    def clean_fields(self, exclude=None):
        for f in self._meta.fields:
            if f.name in exclude:
                continue
            clean_func = 'clean_' + f.name
            if callable(getattr(self, clean_func, None)):
                raw_value = getattr(self, f.attname)
                precedent_value = self._old_values[f.attname][-2] if len(self._old_values[f.attname]) > 1 else None
                setattr(self, f.name, getattr(self, clean_func)(raw_value, precedent_value))

        super().clean_fields(exclude)

    def clean_and_insert(self, **kwargs):
        self.full_clean(**kwargs)
        self.save(force_insert=True)

    def clean_and_save(self, **kwargs):
        self.full_clean(**kwargs)
        self.save()
