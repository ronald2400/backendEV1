from django.shortcuts import render

def index(request):
    return render(request, "polls/index.html")

def paginabaldurs(request):
    return render(request, 'polls/PaginaBaldurs.html')