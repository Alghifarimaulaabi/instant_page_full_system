# Environment Variables


## DATABASE_URL

Koneksi database PostgreSQL.

Example:

DATABASE_URL="postgresql://postgres:password@localhost:5432/instanpage"



## AUTH_SECRET

Secret key untuk Auth.js.

Generate:

openssl rand -base64 32



## AUTH_URL

URL aplikasi.

Development:

http://localhost:3000



## MINIO_ENDPOINT

Alamat server MinIO.


## MINIO_ACCESS_KEY

Credential akses MinIO.


## MINIO_SECRET_KEY

Secret key MinIO.


## MIDTRANS_SERVER_KEY

Server key pembayaran Midtrans.


## MIDTRANS_CLIENT_KEY

Client key pembayaran Midtrans.