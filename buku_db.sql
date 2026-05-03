CREATE TABLE buku (
    id SERIAL PRIMARY KEY,
    judul VARCHAR(255),
    penulis VARCHAR(255),
    tahun_terbit INT,
    genre VARCHAR(100)
);