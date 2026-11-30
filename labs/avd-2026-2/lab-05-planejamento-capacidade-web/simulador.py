"""Ponto de partida para o simulador de eventos discretos do Lab 05."""

import argparse
from pathlib import Path

from preparar_trace import ler_trace


def simular(requisicoes):
    # Etapa 2: modele a agenda de eventos e as duas filas FIFO.
    # Retorne os registros por requisição e as métricas do experimento.
    raise NotImplementedError("implemente o simulador na Etapa 2 do roteiro")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("trace", type=Path)
    args = parser.parse_args()
    requisicoes = ler_trace(args.trace)
    print(f"{len(requisicoes)} requisições carregadas de {args.trace}")
    try:
        simular(requisicoes)
    except NotImplementedError as erro:
        parser.exit(1, f"{erro}\n")


if __name__ == "__main__":
    main()
