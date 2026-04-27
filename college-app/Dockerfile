# Step 1: Build the React app
FROM node:22-alpine AS build

WORKDIR /app

# copy package files
COPY package*.json ./

# install dependencies
RUN npm install

# copy all files
COPY . .

# build project
RUN npm run build


# Step 2: Serve with nginx
FROM nginx:alpine

# copy build files to nginx
COPY --from=build /app/dist /usr/share/nginx/html

# expose port
EXPOSE 80

# start nginx
CMD ["nginx", "-g", "daemon off;"]