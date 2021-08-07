FROM node:14 as react 

WORKDIR /code
COPY ./frontend .
RUN npm install --force
RUN npm run build

FROM python:3
ENV PYTHONUNBUFFERED=1

WORKDIR /code
COPY . .
RUN pip install -r requirements.txt
COPY --from=react /code/build ./frontend/build

