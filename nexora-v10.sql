--
-- PostgreSQL database dump
--

\restrict 2lXilGaqYuuyVinhhZHcu4TR73ktiBuGlK8js9JAeOOcyPozuw32NyYKCnxbP0R

-- Dumped from database version 16.16 (Debian 16.16-1.pgdg13+1)
-- Dumped by pg_dump version 16.16 (Debian 16.16-1.pgdg13+1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: messages; Type: TABLE; Schema: public; Owner: nexora
--

CREATE TABLE public.messages (
    id uuid NOT NULL,
    sender uuid,
    recipient uuid,
    body text NOT NULL,
    created timestamp with time zone DEFAULT now()
);


ALTER TABLE public.messages OWNER TO nexora;

--
-- Name: profiles; Type: TABLE; Schema: public; Owner: nexora
--

CREATE TABLE public.profiles (
    user_id uuid NOT NULL,
    name text DEFAULT ''::text NOT NULL,
    theme text DEFAULT 'dark'::text NOT NULL
);


ALTER TABLE public.profiles OWNER TO nexora;

--
-- Name: records; Type: TABLE; Schema: public; Owner: nexora
--

CREATE TABLE public.records (
    id uuid NOT NULL,
    user_id uuid,
    module text NOT NULL,
    data jsonb NOT NULL,
    created timestamp with time zone DEFAULT now()
);


ALTER TABLE public.records OWNER TO nexora;

--
-- Name: sessions; Type: TABLE; Schema: public; Owner: nexora
--

CREATE TABLE public.sessions (
    token text NOT NULL,
    user_id uuid,
    expires timestamp with time zone NOT NULL
);


ALTER TABLE public.sessions OWNER TO nexora;

--
-- Name: users; Type: TABLE; Schema: public; Owner: nexora
--

CREATE TABLE public.users (
    id uuid NOT NULL,
    email text NOT NULL,
    password text NOT NULL
);


ALTER TABLE public.users OWNER TO nexora;

--
-- Name: v8_audit; Type: TABLE; Schema: public; Owner: nexora
--

CREATE TABLE public.v8_audit (
    id bigint NOT NULL,
    actor uuid,
    action text NOT NULL,
    created timestamp with time zone DEFAULT now()
);


ALTER TABLE public.v8_audit OWNER TO nexora;

--
-- Name: v8_audit_id_seq; Type: SEQUENCE; Schema: public; Owner: nexora
--

CREATE SEQUENCE public.v8_audit_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.v8_audit_id_seq OWNER TO nexora;

--
-- Name: v8_audit_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: nexora
--

ALTER SEQUENCE public.v8_audit_id_seq OWNED BY public.v8_audit.id;


--
-- Name: v8_preferences; Type: TABLE; Schema: public; Owner: nexora
--

CREATE TABLE public.v8_preferences (
    user_id uuid NOT NULL,
    data jsonb DEFAULT '{}'::jsonb NOT NULL
);


ALTER TABLE public.v8_preferences OWNER TO nexora;

--
-- Name: v8_shares; Type: TABLE; Schema: public; Owner: nexora
--

CREATE TABLE public.v8_shares (
    record_id uuid NOT NULL,
    recipient uuid NOT NULL
);


ALTER TABLE public.v8_shares OWNER TO nexora;

--
-- Name: v9_ai_history; Type: TABLE; Schema: public; Owner: nexora
--

CREATE TABLE public.v9_ai_history (
    id bigint NOT NULL,
    user_id uuid,
    question text NOT NULL,
    answer text NOT NULL,
    mode text NOT NULL,
    created timestamp with time zone DEFAULT now()
);


ALTER TABLE public.v9_ai_history OWNER TO nexora;

--
-- Name: v9_ai_history_id_seq; Type: SEQUENCE; Schema: public; Owner: nexora
--

CREATE SEQUENCE public.v9_ai_history_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.v9_ai_history_id_seq OWNER TO nexora;

--
-- Name: v9_ai_history_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: nexora
--

ALTER SEQUENCE public.v9_ai_history_id_seq OWNED BY public.v9_ai_history.id;


--
-- Name: v9_drafts; Type: TABLE; Schema: public; Owner: nexora
--

CREATE TABLE public.v9_drafts (
    user_id uuid NOT NULL,
    draft_key text NOT NULL,
    body text NOT NULL,
    updated timestamp with time zone DEFAULT now()
);


ALTER TABLE public.v9_drafts OWNER TO nexora;

--
-- Name: v8_audit id; Type: DEFAULT; Schema: public; Owner: nexora
--

ALTER TABLE ONLY public.v8_audit ALTER COLUMN id SET DEFAULT nextval('public.v8_audit_id_seq'::regclass);


--
-- Name: v9_ai_history id; Type: DEFAULT; Schema: public; Owner: nexora
--

ALTER TABLE ONLY public.v9_ai_history ALTER COLUMN id SET DEFAULT nextval('public.v9_ai_history_id_seq'::regclass);


--
-- Data for Name: messages; Type: TABLE DATA; Schema: public; Owner: nexora
--

COPY public.messages (id, sender, recipient, body, created) FROM stdin;
\.


--
-- Data for Name: profiles; Type: TABLE DATA; Schema: public; Owner: nexora
--

COPY public.profiles (user_id, name, theme) FROM stdin;
fb122cf2-6e8f-4259-8c0f-035a3756fc5c	Dev	dark
\.


--
-- Data for Name: records; Type: TABLE DATA; Schema: public; Owner: nexora
--

COPY public.records (id, user_id, module, data, created) FROM stdin;
\.


--
-- Data for Name: sessions; Type: TABLE DATA; Schema: public; Owner: nexora
--

COPY public.sessions (token, user_id, expires) FROM stdin;
6d100fcd360614bdaa6642642df4ee241b1a618df797d7f1f1ffb8ffe6b28483	fb122cf2-6e8f-4259-8c0f-035a3756fc5c	2026-12-09 16:56:10.838779+00
\.


--
-- Data for Name: users; Type: TABLE DATA; Schema: public; Owner: nexora
--

COPY public.users (id, email, password) FROM stdin;
fb122cf2-6e8f-4259-8c0f-035a3756fc5c	devshetasheta@gmail.com	9242e41de7db5472c3b93ce8d508382d:9e17738481c6aa4075512eacd36e9120738bddb141f390d70f25077eca7427d9f02652ecaa5b786c0c5436d58eb720901b42bfc51a5a0c6ec2158f0c8ad628ab
\.


--
-- Data for Name: v8_audit; Type: TABLE DATA; Schema: public; Owner: nexora
--

COPY public.v8_audit (id, actor, action, created) FROM stdin;
\.


--
-- Data for Name: v8_preferences; Type: TABLE DATA; Schema: public; Owner: nexora
--

COPY public.v8_preferences (user_id, data) FROM stdin;
fb122cf2-6e8f-4259-8c0f-035a3756fc5c	{"budget": 5000, "aiTasks": false, "aiFinance": false}
\.


--
-- Data for Name: v8_shares; Type: TABLE DATA; Schema: public; Owner: nexora
--

COPY public.v8_shares (record_id, recipient) FROM stdin;
\.


--
-- Data for Name: v9_ai_history; Type: TABLE DATA; Schema: public; Owner: nexora
--

COPY public.v9_ai_history (id, user_id, question, answer, mode, created) FROM stdin;
1	fb122cf2-6e8f-4259-8c0f-035a3756fc5c	d	You have 0 open tasks. Income: ₹0; expenses: ₹0. Review your upcoming calendar entries and prioritize unfinished tasks.	Local summary	2026-12-02 18:51:25.040553+00
\.


--
-- Data for Name: v9_drafts; Type: TABLE DATA; Schema: public; Owner: nexora
--

COPY public.v9_drafts (user_id, draft_key, body, updated) FROM stdin;
\.


--
-- Name: v8_audit_id_seq; Type: SEQUENCE SET; Schema: public; Owner: nexora
--

SELECT pg_catalog.setval('public.v8_audit_id_seq', 1, false);


--
-- Name: v9_ai_history_id_seq; Type: SEQUENCE SET; Schema: public; Owner: nexora
--

SELECT pg_catalog.setval('public.v9_ai_history_id_seq', 1, true);


--
-- Name: messages messages_pkey; Type: CONSTRAINT; Schema: public; Owner: nexora
--

ALTER TABLE ONLY public.messages
    ADD CONSTRAINT messages_pkey PRIMARY KEY (id);


--
-- Name: profiles profiles_pkey; Type: CONSTRAINT; Schema: public; Owner: nexora
--

ALTER TABLE ONLY public.profiles
    ADD CONSTRAINT profiles_pkey PRIMARY KEY (user_id);


--
-- Name: records records_pkey; Type: CONSTRAINT; Schema: public; Owner: nexora
--

ALTER TABLE ONLY public.records
    ADD CONSTRAINT records_pkey PRIMARY KEY (id);


--
-- Name: sessions sessions_pkey; Type: CONSTRAINT; Schema: public; Owner: nexora
--

ALTER TABLE ONLY public.sessions
    ADD CONSTRAINT sessions_pkey PRIMARY KEY (token);


--
-- Name: users users_email_key; Type: CONSTRAINT; Schema: public; Owner: nexora
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_email_key UNIQUE (email);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: nexora
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);


--
-- Name: v8_audit v8_audit_pkey; Type: CONSTRAINT; Schema: public; Owner: nexora
--

ALTER TABLE ONLY public.v8_audit
    ADD CONSTRAINT v8_audit_pkey PRIMARY KEY (id);


--
-- Name: v8_preferences v8_preferences_pkey; Type: CONSTRAINT; Schema: public; Owner: nexora
--

ALTER TABLE ONLY public.v8_preferences
    ADD CONSTRAINT v8_preferences_pkey PRIMARY KEY (user_id);


--
-- Name: v8_shares v8_shares_pkey; Type: CONSTRAINT; Schema: public; Owner: nexora
--

ALTER TABLE ONLY public.v8_shares
    ADD CONSTRAINT v8_shares_pkey PRIMARY KEY (record_id, recipient);


--
-- Name: v9_ai_history v9_ai_history_pkey; Type: CONSTRAINT; Schema: public; Owner: nexora
--

ALTER TABLE ONLY public.v9_ai_history
    ADD CONSTRAINT v9_ai_history_pkey PRIMARY KEY (id);


--
-- Name: v9_drafts v9_drafts_pkey; Type: CONSTRAINT; Schema: public; Owner: nexora
--

ALTER TABLE ONLY public.v9_drafts
    ADD CONSTRAINT v9_drafts_pkey PRIMARY KEY (user_id, draft_key);


--
-- Name: records_owner; Type: INDEX; Schema: public; Owner: nexora
--

CREATE INDEX records_owner ON public.records USING btree (user_id, module);


--
-- Name: messages messages_recipient_fkey; Type: FK CONSTRAINT; Schema: public; Owner: nexora
--

ALTER TABLE ONLY public.messages
    ADD CONSTRAINT messages_recipient_fkey FOREIGN KEY (recipient) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: messages messages_sender_fkey; Type: FK CONSTRAINT; Schema: public; Owner: nexora
--

ALTER TABLE ONLY public.messages
    ADD CONSTRAINT messages_sender_fkey FOREIGN KEY (sender) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: profiles profiles_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: nexora
--

ALTER TABLE ONLY public.profiles
    ADD CONSTRAINT profiles_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: records records_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: nexora
--

ALTER TABLE ONLY public.records
    ADD CONSTRAINT records_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: sessions sessions_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: nexora
--

ALTER TABLE ONLY public.sessions
    ADD CONSTRAINT sessions_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: v8_audit v8_audit_actor_fkey; Type: FK CONSTRAINT; Schema: public; Owner: nexora
--

ALTER TABLE ONLY public.v8_audit
    ADD CONSTRAINT v8_audit_actor_fkey FOREIGN KEY (actor) REFERENCES public.users(id) ON DELETE SET NULL;


--
-- Name: v8_preferences v8_preferences_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: nexora
--

ALTER TABLE ONLY public.v8_preferences
    ADD CONSTRAINT v8_preferences_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: v8_shares v8_shares_recipient_fkey; Type: FK CONSTRAINT; Schema: public; Owner: nexora
--

ALTER TABLE ONLY public.v8_shares
    ADD CONSTRAINT v8_shares_recipient_fkey FOREIGN KEY (recipient) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: v8_shares v8_shares_record_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: nexora
--

ALTER TABLE ONLY public.v8_shares
    ADD CONSTRAINT v8_shares_record_id_fkey FOREIGN KEY (record_id) REFERENCES public.records(id) ON DELETE CASCADE;


--
-- Name: v9_ai_history v9_ai_history_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: nexora
--

ALTER TABLE ONLY public.v9_ai_history
    ADD CONSTRAINT v9_ai_history_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- Name: v9_drafts v9_drafts_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: nexora
--

ALTER TABLE ONLY public.v9_drafts
    ADD CONSTRAINT v9_drafts_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;


--
-- PostgreSQL database dump complete
--

\unrestrict 2lXilGaqYuuyVinhhZHcu4TR73ktiBuGlK8js9JAeOOcyPozuw32NyYKCnxbP0R

