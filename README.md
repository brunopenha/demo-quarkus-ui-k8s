# demo-quarkus-ui-k8s

Small Quarkus + Quinoa UI that calls `GreetingResource` from `demo-quarkus-k8s`.

The UI is served under `/demo/` and uses the same-origin `/api` gateway path by default. The backend API base URL can still be changed in the page for local development.

## Extensions Used Here

1 - Quinoa - builds and serves the Vite frontend from `src/main/webui`.

```xml
<dependency>
  <groupId>io.quarkiverse.quinoa</groupId>
  <artifactId>quarkus-quinoa</artifactId>
</dependency>
```

2 - Container image Jib - creates the application image from Maven.

```xml
<dependency>
  <groupId>io.quarkus</groupId>
  <artifactId>quarkus-container-image-jib</artifactId>
</dependency>
```

3 - Minikube - generates Minikube manifests and deploys them with Maven.

```xml
<dependency>
    <groupId>io.quarkus</groupId>
    <artifactId>quarkus-minikube</artifactId>
</dependency>
```

## Creating and Deploying the Minikube Image

Start Minikube and point Docker commands to Minikube's Docker daemon. This keeps the image local to the cluster and avoids pushing to Docker Hub:

```shell
minikube start
eval $(minikube docker-env)
docker info
```

Run the Maven command from the same terminal where `eval $(minikube docker-env)` was executed. If `docker info` fails, Quarkus will fail with `Cannot get an executable name when no container runtime is available` because Jib cannot find a running Docker/Podman daemon.

Generate the frontend, build the Quarkus application image, and deploy it to Minikube:

```shell script
mvn clean package -Dquarkus.container-image.build=true -Dquarkus.kubernetes.deploy=true -Dquarkus.container-image.group=brunopenha
```

You can also run the image build as a direct Quarkus Maven plugin goal:

```shell
mvn quarkus:image-build -Dquarkus.container-image.group=brunopenha
mvn quarkus:deploy -Dquarkus.kubernetes.deployment-target=minikube
```

If Maven still cannot find a container runtime, check the active Docker host:

```shell
echo $DOCKER_HOST
docker context show
docker info
```

For a local Docker daemon, start Docker first. For Minikube, `DOCKER_HOST` should point to Minikube after `eval $(minikube docker-env)`. If you opened a new terminal, run `eval $(minikube docker-env)` again before the Maven command.

> [!TIP]
> In case you are under some Internet office network, include these parameters in Maven clean package execution:

```shell script
-Dhttp.proxyHost=<PROXY IP> -Dhttp.proxyPort=<PROXY PORT> -Dhttps.proxyHost=<PROXY IP> -Dhttps.proxyPort=<PROXY PORT>
```

Open the UI:

```shell
minikube service demo-quarkus-ui-k8s --url
```

Then open `<ui-url>/demo/`. When running outside `bruno-cloud`, set the API base URL to the backend service URL:

```shell
minikube service demo-quarkus-k8s --url
```

When you are done, restore your shell to the normal Docker daemon:

```shell
eval $(minikube docker-env -u)
```

## Running the application in dev mode

You can run your application in dev mode that enables live coding using:

```shell script
./mvnw quarkus:dev
```

> **_NOTE:_**  Quarkus now ships with a Dev UI, which is available in dev mode only at <http://localhost:8080/q/dev/>.

## Packaging and running the application

The application can be packaged using:

```shell script
./mvnw package
```

It produces the `quarkus-run.jar` file in the `target/quarkus-app/` directory.
Be aware that it’s not an _über-jar_ as the dependencies are copied into the `target/quarkus-app/lib/` directory.

The application is now runnable using `java -jar target/quarkus-app/quarkus-run.jar`.

If you want to build an _über-jar_, execute the following command:

```shell script
./mvnw package -Dquarkus.package.jar.type=uber-jar
```

The application, packaged as an _über-jar_, is now runnable using `java -jar target/*-runner.jar`.

## Creating a native executable

You can create a native executable using:

```shell script
./mvnw package -Dnative
```

Or, if you don't have GraalVM installed, you can run the native executable build in a container using:

```shell script
./mvnw package -Dnative -Dquarkus.native.container-build=true
```

You can then execute your native executable with: `./target/demo-quarkus-ui-k8s-1.0.0-SNAPSHOT-runner`

If you want to learn more about building native executables, please consult <https://quarkus.io/guides/maven-tooling>.

## Related Guides

- Quinoa ([guide](https://quarkiverse.github.io/quarkiverse-docs/quarkus-quinoa/dev/index.html)): Develop, build, and serve your npm-compatible web applications such as React, Angular, Vue, Lit, Svelte, Astro, SolidJS, and others alongside Quarkus.

## Provided Code

### Quinoa

Quinoa codestart added a tiny Vite app in src/main/webui. The page is configured to be visible on <a href="/demo/">/demo/</a>.

[Related guide section...](https://quarkiverse.github.io/quarkiverse-docs/quarkus-quinoa/dev/index.html)
