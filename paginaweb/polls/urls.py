from django.urls import path
from . import views

urlpatterns = [
    path("", views.index, name="index"),
    path('paginabaldurs/', views.paginabaldurs, name='paginabaldurs'),
]