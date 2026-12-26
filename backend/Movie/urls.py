from django.conf import settings
from django.contrib import admin
from django.http import HttpResponse
from django.urls import include, path, re_path
from django.views.static import serve


def home(request):
    return HttpResponse("""
        <h1>CinemaSangama API</h1>
        <ul>
            <li><a href="/admin/">Admin panel</a></li>
            <li><a href="/api/movies/">All movies</a></li>
            <li><a href="/api/auth/register/">Register</a></li>
            <li><a href="/api/auth/login/">Login</a></li>
        </ul>
    """)


urlpatterns = [
    path('', home),
    path('admin/', admin.site.urls),
    path('api/', include('App.urls')),
    path('api/auth/', include('User.urls')),
]

if settings.SERVE_MEDIA:
    urlpatterns += [
        re_path(
            r'^media/(?P<path>.*)$',
            serve,
            {'document_root': settings.MEDIA_ROOT},
        ),
    ]