CREATE TABLE applicants (
  id serial PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  zip varchar(10),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE applications (
  id serial PRIMARY KEY,
  applicant_id int REFERENCES applicants(id),
  amount int NOT NULL,
  business_type text,
  revenue bigint,
  status text DEFAULT 'preapproved',
  decision_json jsonb,
  consent_soft_pull boolean,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE audit_logs (
  id serial PRIMARY KEY,
  application_id int REFERENCES applications(id),
  action text NOT NULL,
  payload jsonb,
  created_at timestamptz DEFAULT now()
);
