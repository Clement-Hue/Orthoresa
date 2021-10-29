FROM node:14 as react 

WORKDIR /code
COPY ./frontend/package.json .
RUN npm install --force
COPY ./frontend .
RUN npm run build

FROM python:3.9
ENV PYTHONUNBUFFERED=1

WORKDIR /code

# set the local for messages
RUN apt-get update && apt-get install -y locales
RUN sed -i '/fr_FR.UTF-8/s/^# //g' /etc/locale.gen && \
    locale-gen
ENV LANG fr_FR.UTF-8  
ENV LANGUAGE fr_FR
ENV LC_ALL fr_FR.UTF-8  

COPY ./backend/requirements.txt .
RUN pip install -r requirements.txt
COPY ./backend .
COPY --from=react /code/build ./frontend/build
