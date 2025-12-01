from django.shortcuts import render
from django.http import HttpResponse,JsonResponse
import json
from.models import RegisterForm,fileupload
from django.views.decorators.csrf import csrf_exempt

def message(request):
    return HttpResponse("<h1>welcome to our page</h1>")
@csrf_exempt

def registerdata(request):
    if request.method=='POST':
        data=json.loads(request.body.decode("utf-8"))
        #print(data)
        firstname=data.get("firstname")
        lastname=data.get("lastname")
        email=data.get("email")
        password=data.get("password")
        confirmpass=data.get("confirmpass")
        regno=data.get("regno")
        phoneno=data.get("phoneno")
        address=data.get("address")
        RegisterForm.objects.create(
            firstname=firstname,
            lastname=lastname,
            email=email,
            password=password,
            confirmpass=confirmpass,
            regno=regno,
            phoneno=phoneno,
            address=address
        )
        return JsonResponse({"Message":"registered successfully"})
    return JsonResponse({"error":"only POST method is allowed"})

@csrf_exempt
def login(request):
    if request.method=='POST':
        data=json.loads(request.body.decode("utf-8"))
        email=data.get("email")
        password=data.get("password")
        user=RegisterForm.objects.filter(email=email,password=password)
        if user:
            return JsonResponse({"Message":"login successful"})
        else:
            return JsonResponse({"error":"invalid mail/password"})

    return JsonResponse({"error":"only POST method is allowed"})

# Create your views here.
@csrf_exempt
def File(request):
    if request.method=="POST":
        email=request.POST.get("email")
        queries=request.POST.get("queries")
        documentation=request.FILES.get("documentation")
        image=request.FILES.get("image")
        medialink=request.POST.get("medialink")
        fileupload.objects.create(
            email=email,
            queries=queries,
            documentation=documentation,
            image=image,
            medialink=medialink
        )
        return JsonResponse({"Message":"file upload successfully"})
    return JsonResponse({"error":"only POST method is allowed"})

@csrf_exempt
def getalldata(request):
    if request.method=="GET":
        users=RegisterForm.objects.all()
        data=[]
        for user in users:
            data.append({
                "firstname":user.firstname,
                "lastname":user.lastname,
                "email":user.email,
                "password":user.password,
                "confirmpass":user.confirmpass,
                "regno":user.regno,
                "phoneno":user.phoneno,
                "address":user.address
            })
            return JsonResponse({"data":data})
    return JsonResponse({"error":"only GET method is allowed"})


@csrf_exempt
def delete_data(request):
        if request.method=="DELETE":
            data=json.loads(request.body.decode("utf-8"))
            email=data.get("email")
            user=RegisterForm.objects.filter(email=email)
            if user.exists():
                user.delete()
                return JsonResponse({"Message":"removed sucessfully"})
            else:
                return JsonResponse({"error":"not fount"})
        return JsonResponse({"error":"only delete method is allowed"})

@csrf_exempt
def updateuser(request):
    if request.method=="PUT":
        data=json.loads(request.body.decode("utf-8"))
        email=data.get("email")
        user=RegisterForm.objects.filter(email=email).update(
        firstname=data.get("firstname"),
        lastname=data.get("lastname"),
        password=data.get("password"),
        confirmpass=data.get("confirmpass"),
        regno=data.get("regno"),
        phoneno=data.get("phoneno"),
        address=data.get("address")
            
        )
        return JsonResponse({"Message":"updated successfully"})
    return JsonResponse({"error":"only PUT method is allowed"})


