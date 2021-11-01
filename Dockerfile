FROM python:3.9 as base
ENV PYTHONUNBUFFERED=1

WORKDIR /code

COPY backend/wait-for-it.sh .
COPY backend/requirements.txt .
RUN pip install -r requirements.txt

FROM node:14 as react 

WORKDIR /code
COPY ./frontend/package.json .
RUN npm install --force
COPY ./frontend .
RUN npm run build

FROM base as prod

WORKDIR /code

COPY ./backend .
COPY --from=react /code/build ./frontend/build

