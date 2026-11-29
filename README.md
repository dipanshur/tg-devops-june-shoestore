# SOLE Shoe Store

A responsive, multi-page shoe store built with JSP, CSS, and vanilla JavaScript. Maven packages the complete application, including its local images, into a WAR. No Node.js build step or external frontend CDN is needed.

## Pages and features

- **Home** (`index.jsp`): featured collection and editorial sections.
- **Shop** (`shop.jsp`): six sample products, category filters, search, sorting, and a new-arrivals collection. Filter state is reflected in the URL.
- **Product details** (`product.jsp?id=motion-one`): product information, image views where available, UK sizes, quantity selection, and add to bag.
- **Shopping bag** (`cart.jsp`): saved size variants, quantity updates, removal, shipping calculations, and a clearly labeled demo checkout.
- **Our story** (`about.jsp`): store concept and collection.
- **Contact and help** (`contact.jsp`): FAQ, size guide, and a validated enquiry preview.

The bag is stored in localStorage per application path and stays in sync between tabs. This is a demonstration storefront: product names, prices, and policies are illustrative. Checkout does not process payments or create orders. The enquiry form displays a preview locally; it does not send or save personal details. A production store would need server-side inventory, price validation, orders, payments, and messaging.

## Build the WAR

Prerequisites: **JDK 8 or newer** and **Maven 3.6.3 or newer**, with `JAVA_HOME` and Maven configured. The first build may download Maven plugins.

From the containing `tg-devops-june` workspace:

```powershell
mvn -f .\tg-devops-june-shoestore\pom.xml clean package
```

Or, from this repository:

```powershell
mvn clean package
```

The output is:

```text
target/shoe.war
```

Maven's `package` phase creates the archive because the POM uses `<packaging>war</packaging>`; `<finalName>shoe</finalName>` keeps the output name stable. See the [Apache Maven WAR Plugin documentation](https://maven.apache.org/plugins/maven-war-plugin/usage.html).

## Jenkins build configuration

The POM is at the repository root. For the existing Maven-project job, use:

| Setting | Value |
| --- | --- |
| Root POM | `pom.xml` |
| Goals and options | `clean package` |
| WAR / SSH source file | `target/shoe.war` |

If the build fails inside `Maven35Launcher` with `EntryListAdapter` / `UnsupportedOperationException` before Maven runs any build phases, the stack trace points to the Jenkins Maven integration launcher. Changing application dependencies will not repair that launcher.

Create a dedicated Maven installation under **Manage Jenkins > Tools > Maven installations**, named `Maven-3.9.16`, with automatic installation pinned to **3.9.16**. Select it in this job's **Configure > Build > Maven Version** field and rebuild. This keeps the tool change scoped to this job. Jenkins reports Maven 3.9.16 working around a related launcher incompatibility in [JENKINS-76582](https://issues.jenkins.io/browse/JENKINS-76582). The supplied log does not print the exact version behind its existing `M-11` tool name.

The project has been rebuilt successfully from the repository root locally. Jenkins tool settings must be applied on the Jenkins server; repository edits do not change them.

## Run in Tomcat

Deploy `target/shoe.war` into the `webapps` directory of a JSP-capable Tomcat installation, then start Tomcat. With its default port, open:

```text
http://localhost:8080/shoe/
```

These pages use standard JSP features without Java servlet imports or third-party tag libraries. Tomcat 9 and Tomcat 10.1 are suitable; use the Java version required by your Tomcat installation. A static file server cannot execute JSP.

## Project layout

```text
tg-devops-june-shoestore/
  pom.xml
  src/main/webapp/
    index.jsp, shop.jsp, product.jsp, cart.jsp, about.jsp, contact.jsp
    WEB-INF/
      web.xml
      includes/header.jspf
      includes/footer.jspf
    assets/
      css/styles.css
      js/store.js
      images/
      favicon.svg
```

Edit the sample catalog in `assets/js/store.js` and the shared theme in `assets/css/styles.css`. Headers and footers are shared through JSP fragments. Prices use INR, sizes use UK sizing, and sample shipping is ₹199 below ₹5,000 and free at or above ₹5,000.

## Validation

Verified with Maven 3.8.5 and JDK 18, then deployed the generated WAR to an isolated local Tomcat 10.1.31 instance. All six JSP pages returned HTTP 200. Browser checks covered product search/filtering/sorting, required sizes, bag persistence and cross-tab updates, variant quantities, shipping thresholds, demo checkout, enquiry validation, malformed stored data, and responsive layouts down to 320px. No browser script errors or failed asset requests were observed.

## Photography

Product photography is bundled locally from Unsplash. Images are illustrative, and SOLE is not affiliated with the brands shown.

- [Motion One, front](https://images.unsplash.com/photo-1600185365483-26d7a4cc7519)
- [Motion One, side](https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb)
- [Court Classic](https://images.unsplash.com/photo-1600269452121-4f2416e55c28)
- [The Weekender](https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77)
- [Daily Form](https://images.unsplash.com/photo-1549298916-b41d501d3772)
- [Sprint Knit](https://images.unsplash.com/photo-1542291026-7eec264c27ff)
- [After Hours](https://images.unsplash.com/photo-1543508282-6319a3e2621f)
