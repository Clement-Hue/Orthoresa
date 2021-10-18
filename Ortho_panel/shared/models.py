from django.db import models

class BaseModel(models.Model):
    class Meta:
        abstract = True

    def __setattr__(self, attrname, val):
        setter_func = 'setter_' + attrname
        if callable(getattr(self, setter_func, None)):
            super().__setattr__(attrname, getattr(self, setter_func)(val))
        else:
            super().__setattr__(attrname, val)

    def clean_and_insert(self, **kwargs):
        self.full_clean(**kwargs)
        self.save(force_insert=True)

    def clean_and_save(self, **kwargs):
        self.full_clean(**kwargs)
        self.save()
