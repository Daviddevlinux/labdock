"""Leitura do trace e transformação das chegadas por fator de carga."""

import argparse
import csv
from dataclasses import dataclass, replace
from decimal import Decimal
from pathlib import Path


@dataclass(frozen=True)
class Requisicao:
    id: int
    chegada_ms: Decimal
    tipo: str
    frontend_ms: Decimal
    backend_ms: Decimal


def ler_trace(caminho):
    with caminho.open(encoding="utf-8", newline="") as arquivo:
        return [
            Requisicao(
                int(linha["id"]),
                Decimal(linha["chegada_ms"]),
                linha["tipo"],
                Decimal(linha["frontend_ms"]),
                Decimal(linha["backend_ms"]),
            )
            for linha in csv.DictReader(arquivo)
        ]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("entrada", type=Path)
    parser.add_argument("fator", type=Decimal)
    parser.add_argument("saida", type=Path)
    args = parser.parse_args()
    if not args.fator.is_finite() or args.fator <= 0:
        parser.error("o fator deve ser finito e maior que zero")
    if args.entrada.resolve() == args.saida.resolve():
        parser.error("escolha uma saída diferente do trace de entrada")

    requisicoes = ler_trace(args.entrada)
    args.saida.parent.mkdir(parents=True, exist_ok=True)
    with args.saida.open("w", encoding="utf-8", newline="") as arquivo:
        escritor = csv.writer(arquivo)
        escritor.writerow(Requisicao.__dataclass_fields__)
        for req in requisicoes:
            ajustada = replace(req, chegada_ms=req.chegada_ms / args.fator)
            escritor.writerow(
                (ajustada.id, ajustada.chegada_ms, ajustada.tipo,
                 ajustada.frontend_ms, ajustada.backend_ms)
            )
    print(f"{len(requisicoes)} chegadas gravadas em {args.saida}")


if __name__ == "__main__":
    main()
