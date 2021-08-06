FROM node:alpine as react

COPY ./frontend .
RUN npm install --force
RUN npm run build

FROM python:3
ENV PYTHONUNBUFFERED=1

COPY . .

RUN pip install -r requirements.txt
COPY --from=angular /code/dist ./angular_static


