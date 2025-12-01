from django.urls import path
from.import views
urlpatterns=[
    path("web/",views.message),
    path("data/",views.registerdata),
    path("login/",views.login),
    path("files/",views.File),
    path("get/",views.getalldata),
    path("del/",views.delete_data),
    path("update/",views.updateuser)
]