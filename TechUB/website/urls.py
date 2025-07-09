from django.urls import path
from . import views

urlpatterns = [
    path('home/', views.home),
    path('store/', views.store),
    path('feedback/', views.feedback),
]