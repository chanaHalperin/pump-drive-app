FROM python:3.9-slim

WORKDIR /app
COPY . /app/
USER root

ADD https://netfree.link/dl/unix-ca.sh /home/netfree-unix-ca.sh 
RUN cat  /home/netfree-unix-ca.sh | sh
ENV NODE_EXTRA_CA_CERTS=/etc/ca-bundle.crt
ENV REQUESTS_CA_BUNDLE=/etc/ca-bundle.crt
ENV SSL_CERT_FILE=/etc/ca-bundle.crt

COPY install-deps.sh /tmp/install-deps.sh
RUN bash /tmp/install-deps.sh

WORKDIR /app

RUN pip install -r requirements.txt

EXPOSE 5000
