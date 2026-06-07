.PHONY: install run build test coverage lint docker-build docker-run clean

APP_NAME=marketplace-frontend

install:
	npm install

run:
	npm run dev

build:
	npm run build

test:
	npm run test

coverage:
	npm run coverage

lint:
	npm run lint

docker-build:
	docker build -t $(APP_NAME):latest .

docker-run:
	docker run --rm -p 8081:80 $(APP_NAME):latest

clean:
	rm -rf dist coverage node_modules
