from django.urls import path, include
from rest_framework import routers
from drf_spectacular.views import SpectacularAPIView, SpectacularSwaggerView
from task import views
router = routers.DefaultRouter()
router.register(r'task',views.TaskView, 'task')
urlpatterns = [
    path('api/v1/', include(router.urls)), 
    path("api/schema/", SpectacularAPIView.as_view(), name="schema"),
    path("api/docs/", SpectacularSwaggerView.as_view(url_name="schema")),
]