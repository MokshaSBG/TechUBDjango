from symtable import Class

from django.db import models

# Create your models here.
class Phones(models.Model):
    name = models.CharField(max_length=255)
    brand = models.CharField(max_length=255)
    description = models.CharField(max_length=1023)
    image = models.ImageField

    def __str__(self):
        return self.name


class Laptops(models.Model):
    name = models.CharField(max_length=255)
    brand = models.CharField(max_length=255)
    description = models.CharField(max_length=1023)
    image = models.ImageField

    def __str__(self):
        return self.name

class SmartWatches(models.Model):
    name = models.CharField(max_length=255)
    brand = models.CharField(max_length=255)
    description = models.CharField(max_length=1023)
    image = models.ImageField

    def __str__(self):
        return self.name

class VrArHeadSets(models.Model):
    name = models.CharField(max_length=255)
    brand = models.CharField(max_length=255)
    description = models.CharField(max_length=1023)
    image = models.ImageField

    def __str__(self):
        return self.name

class FeedBacks(models.Model):
    name = models.CharField(max_length=255)
    email = models.CharField(max_length=255)
    comments = models.CharField(max_length=1023)
    rating = models.IntegerField(default=10)

    def __str__(self):
        return self.name