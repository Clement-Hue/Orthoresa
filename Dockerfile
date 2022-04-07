FROM python:3.10 as base
ENV PYTHONUNBUFFERED=1

WORKDIR /code

COPY fastapi/requirements.txt .
RUN pip install --no-cache-dir --upgrade  -r requirements.txt

FROM base as test

ENTRYPOINT ptw

FROM base as coverage

ENTRYPOINT pytest --cov=. --cov-report=html

FROM node:16 as react 

WORKDIR /code
COPY ./frontend/package.json .
RUN npm install --force
COPY ./frontend .
RUN npm run build

FROM base as prod

WORKDIR /code

COPY ./fastapi .
COPY --from=react /code/build ./frontend/build

