CREATE TABLE IF NOT EXISTS about (
    version TEXT NOT NULL,
    PRIMARY KEY (version)
);
INSERT INTO about (
        version
    )
VALUES (
        '1.0.0'
    )
ON CONFLICT DO NOTHING;

