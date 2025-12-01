from django.db import models
class RegisterForm(models.Model):
    firstname=models.CharField(max_length=100)
    lastname=models.CharField(max_length=100)
    email=models.EmailField(unique=True)
    password=models.CharField(max_length=100)
    confirmpass=models.CharField(max_length=100) 
    regno=models.CharField(max_length=100)
    phoneno=models.CharField(max_length=100)
    address=models.TextField()

class fileupload(models.Model):
    email=models.EmailField(unique=True)
    queries=models.TextField()
    documentation=models.FileField(upload_to="doc/",blank=True,null=True)
    image=models.ImageField(upload_to="img/",blank=True,null=True)
    medialink=models.URLField(blank=True,null=True)



# Create your models here.

