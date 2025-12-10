# notes architecture

### Errors:

 - Lots of anys
 - No components, all in pages
 - Fetch directly in comonent not through services
 - Navigate to country by name not by id
 - etc...

### Target architecture:

```
src/app/
  ├── components/
  ├──── micro/
  ├────── card/...
  ├────── card-with-number/...
  ├──── macro/
  ├────── header/...
  ├────── chart-round/...
  ├────── chart-lines/...
  ├──── layouts/
  ├────── leftright-topdown/...
  ├── pages/
  ├──── home/...
  ├──── country/...
  ├──── not-found/...
  ├── services/
  ├──── country.service.ts
  ├── models/
  ├──── country.model.ts
```

### tools to help fix:
  
  - eslint
  - prettier
  - (husky & co)
