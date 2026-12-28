#!/bin/sh
# O nginx executa este arquivo ao subir. O serviço do formulário fica ao lado dele e, se cair, volta em 2 segundos.
(
  while :; do
    node /srv/contato/contato.mjs || echo "contato: o serviço caiu e vai voltar." >&2
    sleep 2
  done
) &
