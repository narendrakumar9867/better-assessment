from flask import abort


def raise_404(message: str):
    abort(404, description=message)


def raise_400(message: str):
    abort(400, description=message)


def raise_422(message: str):
    abort(422, description=message)


def raise_409(message: str):
    abort(409, description=message)