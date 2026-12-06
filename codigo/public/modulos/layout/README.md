## Adicionando o header e footer à página

Primeiramente, dentro da tag `<head>`, vocês devem importar tanto o css do bootstrap quanto o layout.css.

```
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet"
        integrity="sha384-sRIl4kxILFvY47J16cr9ZwB07vP4J8+LH7qKQnuqkuIAvNWLzeN8tE5YBujZqJLB" crossorigin="anonymous">
<link rel="stylesheet" href="../layout/layout.css">
```

Após isso, no fim da tag `<body>`, vocês devem importar tanto o js do bootstrap quanto o layout.js.

```
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"
        integrity="sha384-FKyoEForCGlyvwx9Hj09JcYn3nv7wiPVlz7YYwJrWVcXK/BmnVDxM+D2scQbITxI"
        crossorigin="anonymous"></script>
<script src="../layout/layout.js"></script>
```

Agora adicione a seguinte tag no início da tag `<body>`.

```
<header id="main-header"></header>
```

Finalmente, adicione a tag a seguir depois da tag `<main>`, no fim da tag `<body>`.

```
<footer id="main-footer"></footer>
```