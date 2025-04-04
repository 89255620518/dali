import base64
import datetime

import requests
from django.conf import settings
from django.contrib.auth import authenticate
from django.core.mail import send_mail
from django.utils.decorators import method_decorator
from django.utils.translation import gettext_lazy as _
from django.views.decorators.csrf import csrf_exempt
from rest_framework import status
from rest_framework.authtoken.models import Token
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.views import APIView

from goods.models import Goods
from .backends import PhoneBackend


@method_decorator(csrf_exempt, name='dispatch')
class TokenCreateByPhoneView(APIView):
    def post(self, request):
        phone = request.data.get('phone')
        password = request.data.get('password')

        if phone is None or password is None:
            return Response(
                {'message': _('Телефон и пароль являются '
                              'обязательными полями')},
                status=status.HTTP_400_BAD_REQUEST
            )

        user = authenticate(
            request,
            phone=phone,
            password=password,
            backend=PhoneBackend()
        )

        if not user:
            return Response({'message': _('Неверный телефон или пароль.')},
                            status=status.HTTP_401_UNAUTHORIZED)

        token, created = Token.objects.get_or_create(user=user)

        return Response({'auth_token': token.key})


@api_view(['POST'])
@permission_classes([IsAuthenticated])
# def send_order(request):
#     user = request.user
#     now = datetime.now()
#     date = now.strftime("%d %B %Y, %A %H:%M")
#     address = request.data.get('address', '')
#     delivery_time = request.data.get('delivery_time', '')
#     comment = request.data.get('comment', '')
#     description = request.data.get('description', '')
#     goods_ids = request.data.get('goods_ids', [])
#     count_goods = request.data.get('count_goods', [])
#     price_goods = request.data.get('price_goods', [])
#     final_price = request.data.get('final_price', '')
#     goods_list = Goods.objects.filter(pk__in=goods_ids)
#     first_name = user.first_name
#     last_name = user.last_name
#     phone = user.phone
#     email_user = user.email
#     message = (f"ЗАКАЗ НА ДОСТАВКУ ОТ {last_name} {first_name}\n\n"
#                f"НОМЕР ТЕЛЕФОНА: {phone}\nПОЧТА: {email_user}\n\n"
#                f"ДАТА ЗАКАЗА: {date}\n\n"
#                f"НАЗВАНИЕ: {description}\n\n"
#                f"АДРЕС ДОСТАВКИ: {address}\n\n"
#                f"ДАТА ДОСТАВКИ: {delivery_time}\n\n"
#                f"КОММЕНТАРИЙ ОТ ПОЛЬЗОВАТЕЛЯ:\n{comment}\n\n\n")
#     for i, goods in enumerate(goods_list):
#         message += (f"ТОВАР {i + 1}:\n"
#                     f"НАЗВАНИЕ: {goods.title}\n"
#                     f"КОЛИЧЕСТВО: {count_goods[i]}\n"
#                     f"ЦЕНА: {price_goods[i]}\n\n")
#     message += f"ОБЩАЯ СУММА: {final_price}"
#     send_mail(
#         f"ЗАКАЗ НА ДОСТАВКУ ОТ {last_name} {first_name}",
#         message,
#         settings.DEFAULT_FROM_EMAIL,
#         [settings.DEFAULT_FROM_EMAIL],
#         fail_silently=False,
#     )
#     return Response({'success': 'Сообщение успешно отправлено'})
def send_order(request):
    user = request.user
    now = datetime.now()
    date = now.strftime("%d %B %Y, %A %H:%M")
    address = request.data.get('address', '')
    comments = request.data.get('comments', '')
    description = request.data.get('description', '')
    delivery_time = request.data.get('delivery_time', '')
    goods_ids = request.data.get('goods_id', [])
    count_goods = request.data.get('count_goods', [])
    price_goods = request.data.get('price_goods', [])
    final_price = request.data.get('final_price', '')
    goods_list = Goods.objects.filter(pk__in=goods_ids)

    first_name = user.first_name
    last_name = user.last_name
    phone = user.phone
    email_user = user.email

    message = (f"ЗАКАЗ ОТ {last_name} {first_name}\n\n"
               f"НАЗВАНИЕ ЗАКАЗА: {description}\n\n"
               f"НОМЕР ТЕЛЕФОНА: {phone}\nПОЧТА: {email_user}\n\nЗАКАЗ:\n"
               f"ДАТА ЗАКАЗА: {date}\nАДРЕС ДОСТАВКИ:{address}\n"
               f"ДАТА ДОСТАВКИ: {delivery_time}\n"
               f"КОММЕНТАРИИ: {comments}\n\n")

    for i, goods in enumerate(goods_list):
        message += (f"ТОВАР {i + 1}:\n"
                    f"НАЗВАНИЕ: {goods.title}\n"
                    f"КОЛИЧЕСТВО: {count_goods[i]}\n"
                    f"ЦЕНА: {price_goods[i]}\n\n")
    message += f"ОБЩАЯ СУММА: {final_price}"
    send_mail(
        f"ЗАКАЗ ОТ {last_name} {first_name}",
        message,
        settings.DEFAULT_FROM_EMAIL,
        [settings.DEFAULT_FROM_EMAIL],
        # тут
        fail_silently=False,
    )
    return Response({'success': 'Сообщение успешно отправлено'})


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def send_taxi(request):
    date = request.data.get('date', '')
    time = request.data.get('time', '')
    first_name = request.data.get('first_name', '')
    phone = request.data.get('phone', '')
    address = request.data.get('address', '')
    message = (f"БРОНИРОВАНИЕ ТАКСИ ОТ {first_name}\n\n"
               f"НОМЕР ТЕЛЕФОНА: {phone}\nДАТА И ВРЕМЯ БРОНИРОВАНИЯ: "
               f"{date} {time}\nАДРЕС: {address}")
    send_mail(
        f"БРОНИРОВАНИЕ ТАКСИ ОТ {first_name}",
        message,
        settings.DEFAULT_FROM_EMAIL,
        [settings.DEFAULT_FROM_EMAIL],
        fail_silently=False,
    )
    return Response({'success': 'Сообщение успешно отправлено'})


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def send_banquet(request):
    date_time = request.data.get('date_time', '')
    first_name = request.data.get('first_name', '')
    phone = request.data.get('phone', '')
    email_user = request.data.get('email_user', '')
    hall = request.data.get('hall', '')
    count_people = request.data.get('count_people', '')
    additional_services = request.data.get('additional_services', '')

    # Проверка обязательных полей
    if not all([date_time, first_name, phone, email_user, hall, count_people]):
        return Response({'error': 'Заполните обязательные поля.'}, status=400)

    admin_message = (f"БРОНИРОВАНИЕ БАНКЕТА ОТ {first_name}\n\n"
                     f"НОМЕР ТЕЛЕФОНА: {phone}\n"
                     f"ПОЧТА: {email_user}\n"
                     f"ЗАЛ: {hall}\n"
                     f"КОЛИЧЕСТВО ГОСТЕЙ: {count_people}\n"
                     f"ДАТА И ВРЕМЯ БРОНИРОВАНИЯ: {date_time}\n\n"
                     f"ДОП. УСЛУГИ: {additional_services}")

    user_message = (f"Здравствуйте, {first_name}!\n\n"
                    f"Ваш банкет успешно забронирован!\n"
                    f"ДАТА И ВРЕМЯ БРОНИРОВАНИЯ: {date_time}\n\n"
                    f"ЗАЛ: {hall}\n"
                    f"КОЛИЧЕСТВО ГОСТЕЙ: {count_people}\n"
                    f"ДОП. УСЛУГИ: {additional_services}\n\n")

    try:
        send_mail(
            f"БРОНИРОВАНИЕ БАНКЕТА ОТ {first_name}",
            admin_message,
            settings.DEFAULT_FROM_EMAIL,
            [settings.DEFAULT_FROM_EMAIL],
            fail_silently=False,
        )

        send_mail(
            "Подтверждение бронирования банкета",
            user_message,
            settings.DEFAULT_FROM_EMAIL,
            [email_user],
            fail_silently=False,
        )
        return Response({'success': 'Сообщение отправлено'}, status=200)
    except Exception:
        return Response({'error': 'Ошибка отправки сообщения.'}, status=500)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def send_hookah(request):
    hall = request.data.get('hall', '')
    date = request.data.get('date', '')
    time = request.data.get('time', '')
    first_name = request.data.get('first_name', '')
    phone = request.data.get('phone', '')
    count_people = request.data.get('count_people', '')
    comment = request.data.get('comment', '')
    message = (f"БРОНИРОВАНИЕ СТОЛА В КАЛЬЯННОЙ ОТ {first_name}\n\n"
               f"НОМЕР ТЕЛЕФОНА: {phone}\nЗАЛ: {hall}\n"
               f"КОЛИЧЕСТВО ГОСТЕЙ: {count_people}\n"
               f"ДАТА И ВРЕМЯ БРОНИРОВАНИЯ: {date} {time}\n\n"
               f"КОММЕНТАРИЙ: {comment}")
    send_mail(
        f"БРОНИРОВАНИЕ СТОЛА В КАЛЬЯННОЙ ОТ {first_name}",
        message,
        settings.DEFAULT_FROM_EMAIL,
        [settings.DEFAULT_FROM_EMAIL],
        fail_silently=False,
    )
    return Response({'success': 'Сообщение успешно отправлено'})


# @api_view(["POST"])
# @permission_classes([IsAuthenticated])
# def payment(request):
#     user = "admin"
#     password = "2a0bc5f99012"
#     base64_auth = base64.b64encode(f"{user}:{password}".encode()).decode()
#     headers = {
#         'Content-Type': 'application/x-www-form-urlencoded',
#         'Authorization': f'Basic {base64_auth}'
#     }
#     server_paykeeper = "https://tyteda-1.server.paykeeper.ru"

#     price = request.data.get('price')
#     num_order = request.data.get('num_order', '')
#     user_data = request.user
#     client_id = user_data.last_name + ' ' + user_data.first_name
#     client_email = user_data.email
#     service_name = request.data.get('service_name', '')
#     client_phone = user_data.phone
#     if not price or not num_order or not service_name:
#         return Response(
#             {'error': 'Отсутствуют обязательные поля в запросе'},
#             status=status.HTTP_400_BAD_REQUEST
#         )
#     payment_data = {
#         "pay_amount": int(price),
#         "clientid": client_id,
#         "orderid": num_order,
#         "client_email": client_email,
#         "service_name": service_name,
#         "client_phone": f"{client_phone}"
#     }

#     # Готовим первый запрос на получение токена безопасности
#     uri = "/info/settings/token/"
#     token_response = requests.get(server_paykeeper + uri, headers=headers)
#     token_data = token_response.json()

#     # В ответе должно быть заполнено поле token, иначе - ошибка
#     if 'token' not in token_data:
#         raise Exception("Token not found.")
#     token = token_data['token']

#     # Готовим запрос 3.4 JSON API на получение счёта
#     uri = "/change/invoice/preview/"
#     invoice_response = requests.post(
#         f"{server_paykeeper}{uri}",
#         headers=headers,
#         data=payment_data
#     )
#     invoice_data = invoice_response.json()

#     # Формируем список POST параметров
#     payment_data['token'] = token
#     invoice_response = requests.post(
#         server_paykeeper + uri,
#         headers=headers,
#         data=payment_data
#     )
#     invoice_data = invoice_response.json()

#     # В ответе должно быть поле invoice_id, иначе - ошибка
#     if 'invoice_id' not in invoice_data:
#         send_payment_confirmation(request.user, '', 'failed')
#         return Response(
#             {'error': 'Invoice ID not found.'},
#             status=status.HTTP_400_BAD_REQUEST
#         )

#     invoice_id = invoice_data['invoice_id']
#     link = f"{server_paykeeper}/bill/{invoice_id}/"

#     send_payment_confirmation(request.user, link, 'success')

#     return Response({'success': f'{link}'})
@api_view(["POST"])
@permission_classes([IsAuthenticated])
def payment(request):
    user = "admin"
    password = "1234567Asd!"
    base64_auth = base64.b64encode(f"{user}:{password}".encode()).decode()
    headers = {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Authorization': f'Basic {base64_auth}'
    }
    server_paykeeper = "https://dali-khinkali.server.paykeeper.ru"

    user = request.user
    price = request.data.get('price')
    num_order = request.data.get('num_order', '')
    user_data = request.user
    client_id = user_data.last_name + ' ' + user_data.first_name
    client_email = user_data.email
    service_name = request.data.get('service_name', '')
    client_phone = user_data.phone

    if not price or not num_order or not service_name:
        return Response(
            {'error': 'Отсутствуют обязательные поля в запросе'},
            status=status.HTTP_400_BAD_REQUEST
        )

    payment_data = {
        "pay_amount": int(price),
        "clientid": client_id,
        "orderid": num_order,
        "client_email": client_email,
        "service_name": service_name,
        "client_phone": f"{client_phone}"
    }

    # Готовим первый запрос на получение токена безопасности
    uri = "/info/settings/token/"
    token_response = requests.get(server_paykeeper + uri, headers=headers)
    token_data = token_response.json()

    # В ответе должно быть заполнено поле token, иначе - ошибка
    if 'token' not in token_data:
        return Response({'error': 'Не удалось получить токен'}, status=400)

    token = token_data['token']

    # Готовим запрос 3.4 JSON API на получение счёта
    uri = "/change/invoice/preview/"

    # Формируем список POST параметров
    payment_data['token'] = token
    invoice_response = requests.post(
        server_paykeeper + uri,
        headers=headers,
        data=payment_data
    )
    invoice_data = invoice_response.json()

    # В ответе должно быть поле invoice_id, иначе - ошибка
    if 'invoice_id' not in invoice_data:
        return Response({'error': 'Не удалось получить ID'}, status=400)

    invoice_id = invoice_data['invoice_id']
    # В этой переменной прямая ссылка на оплату с заданными параметрами
    link = f"{server_paykeeper}/bill/{invoice_id}/"

    return Response({'success': f'{link}', 'payment_status': 'success', })
