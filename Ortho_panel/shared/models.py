from django.db import models

class BaseModel(models.Model):
    class Meta:
        abstract = True

    def save(self, clean_mode="clean", *args, **kwargs):
        if clean_mode == 'clean':
            self.clean()
        elif clean_mode == "full_clean":
            self.clean()
        elif clean_mode is not None:
            raise AssertionError("Clean mode is either 'clean', 'full_clean' or None ")
        super().save(*args, **kwargs)

