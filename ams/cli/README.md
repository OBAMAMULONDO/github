# Inventory CLI

```bash
cd cli && npm install && npm link
inventory --help
inventory asset list
inventory asset create
inventory barcode generate BC123
inventory barcode scan BC123
inventory report generate
```

Config (~/.inventory-cli.json):
```json
{ "apiUrl":"http://localhost:4000/api", "token":"<JWT>" }
```
