from django.shortcuts import render
from django.http import HttpResponse
from django.template import loader


# Create your views here.




def anasayfa(request): return render(request, 'mainapp/anasayfa.html')
def galeri(request): return render(request, 'mainapp/galeri.html')
def sponsorlarımız(request): return render(request, 'mainapp/sponsorlarımız.html')
def projelerimiz(request): return render(request, 'mainapp/projelerimiz.html')
def takımımız(request): return render(request, 'mainapp/takımımız.html')

# Alt ekip sayfaları:
def yazılım(request): return render(request, 'mainapp/yazılım.html')
def mekanik(request): return render(request, 'mainapp/mekanik.html')
def organizasyon(request): return render(request, 'mainapp/organizasyon.html')
def aviyonik(request): return render(request, 'mainapp/aviyonik.html')
def uçuşbilimleri(request): return render(request, 'mainapp/uçuşbilimleri.html')
def malzeme_imalat(request): return render(request, 'mainapp/malzeme_imalat.html')