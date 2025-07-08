FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./

RUN npm config set strict-ssl false && npm install && npm install date-fns react-datepicker --save

COPY . .

RUN mkdir -p src/locale && \
    [ -f src/locale/en.json ] || echo '{ "CompanyLogin": {}, "Login": {}, "TransportsList": {}, "ArchiveTransports": {}, "Transport": {}, "UpdateTransport": {}, "MapTracking": {}, "DocDisplayer": {}, "PrivacyPolicy": {} }' > src/locale/en.json && \
    [ -f src/locale/he.json ] || echo '{ "CompanyLogin": {}, "Login": {}, "TransportsList": {}, "ArchiveTransports": {}, "Transport": {}, "UpdateTransport": {}, "MapTracking": {}, "DocDisplayer": {}, "PrivacyPolicy": {} }' > src/locale/he.json

RUN npm run build

FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
