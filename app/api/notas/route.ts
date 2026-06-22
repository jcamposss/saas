import { NextResponse } from 'next/server';
import prisma from '../../../src/lib/prisma'; // Mantendo o seu caminho exato do Prisma

// 1. BUSCAR TODAS AS NOTAS
export async function GET() {
  try {
    const notas = await prisma.notaFiscal.findMany({
      orderBy: { dataEmissao: 'desc' },
      include: { fornecedor: true }
    });
    return NextResponse.json(notas);
  } catch (error) {
    return NextResponse.json({ error: 'Erro ao buscar notas' }, { status: 500 });
  }
}

// 2. CADASTRAR UMA NOVA NOTA
export async function POST(request: Request) {
  try {
    const data = await request.json();

    let fornecedor = await prisma.fornecedor.findFirst({
      where: { nome: data.fornecedorNome }
    });

    if (!fornecedor) {
      fornecedor = await prisma.fornecedor.create({
        data: { nome: data.fornecedorNome, cnpj: `N/A-${Date.now()}` }
      });
    }

    const novaNota = await prisma.notaFiscal.create({
      data: {
        mesEntrada: data.mesEntrada,
        numeroRimSap: data.numeroRimSap,
        referencia: data.referencia,
        numeroNota: data.numeroNota,
        tipo: 'GERAL',
        valorTotal: parseFloat(data.valorTotal.toString().replace(',', '.')), 
        dataEmissao: new Date(),
        fornecedorId: fornecedor.id
      }
    });

    return NextResponse.json(novaNota, { status: 201 });
  } catch (error: any) {
    console.error("Erro no servidor:", error);
    return NextResponse.json({ error: 'Erro ao salvar a nota.' }, { status: 500 });
  }
}

// 3. EDITAR UMA NOTA EXISTENTE (NOVO!)
export async function PUT(request: Request) {
  try {
    const data = await request.json();
    const { id, mesEntrada, numeroRimSap, referencia, numeroNota, valorTotal, fornecedorNome } = data;

    if (!id) {
      return NextResponse.json({ error: 'ID da nota não fornecido.' }, { status: 400 });
    }

    // Verifica se o fornecedor mudou ou precisa ser criado
    let fornecedor = await prisma.fornecedor.findFirst({
      where: { nome: fornecedorNome }
    });

    if (!fornecedor) {
      fornecedor = await prisma.fornecedor.create({
        data: { nome: fornecedorNome, cnpj: `N/A-${Date.now()}` }
      });
    }

    // Atualiza os dados da nota fiscal específica
    const notaAtualizada = await prisma.notaFiscal.update({
      where: { id: id },
      data: {
        mesEntrada,
        numeroRimSap,
        referencia,
        numeroNota,
        valorTotal: parseFloat(valorTotal.toString().replace(',', '.')),
        fornecedorId: fornecedor.id
      }
    });

    return NextResponse.json(notaAtualizada, { status: 200 });
  } catch (error: any) {
    console.error("Erro ao atualizar:", error);
    return NextResponse.json({ error: 'Erro ao atualizar a nota.' }, { status: 500 });
  }
}