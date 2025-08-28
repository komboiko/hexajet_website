from django.urls import path
from . import views

urlpatterns = [
    path('', views.anasayfa, name='anasayfa'),
    path('galeri/', views.galeri, name='galeri'),
    path('sponsorlarımız/', views.sponsorlarımız, name='sponsorlarımız'),
    path('projelerimiz/', views.projelerimiz, name='projelerimiz'),
    path('takımımız/', views.takımımız, name='takımımız'),

    path('takımımız/yazılım/', views.yazılım, name='yazılım'),
    path('takımımız/mekanik/', views.mekanik, name='mekanik'),
    path('takımımız/organizasyon/', views.organizasyon, name='organizasyon'),
    path('takımımız/aviyonik/', views.aviyonik, name='aviyonik'),
    path('takımımız/uçuşbilimleri/', views.uçuşbilimleri, name='uçuşbilimleri'),
    path('takımımız/malzeme_imalat/', views.malzeme_imalat, name='malzeme_imalat'),
]