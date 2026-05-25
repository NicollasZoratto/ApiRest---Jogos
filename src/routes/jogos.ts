import { Router } from 'express'
import { PrismaClient } from '@prisma/client'

const router = Router()
const prisma = new PrismaClient()

// POST /jogos - Cadastrar jogo
router.post('/', async (req, res) => {
  const { titulo, idGenero } = req.body

  if (!titulo || !idGenero) {
    return res.status(400).json({ erro: 'Os campos "titulo" e "idGenero" são obrigatórios.' })
  }

  const jogo = await prisma.jogo.create({
    data: { titulo, idGenero },
    include: { genero: true }
  })

  return res.status(201).json(jogo)
})

// GET /jogos - Listar todos os jogos
router.get('/', async (req, res) => {
  const jogos = await prisma.jogo.findMany({
    include: {
      genero: true,
      plataformas: { include: { plataforma: true } }
    }
  })

  return res.json(jogos)
})

// GET /jogos/:id - Buscar jogo por ID
router.get('/:id', async (req, res) => {
  const id = Number(req.params.id)

  const jogo = await prisma.jogo.findUnique({
    where: { id },
    include: {
      genero: true,
      plataformas: { include: { plataforma: true } }
    }
  })

  if (!jogo) {
    return res.status(404).json({ erro: 'Jogo não encontrado.' })
  }

  return res.json(jogo)
})

// POST /jogos/:id/plataformas - Relacionar jogo com plataforma
router.post('/:id/plataformas', async (req, res) => {
  const jogoId = Number(req.params.id)
  const { plataformaId } = req.body

  if (!plataformaId) {
    return res.status(400).json({ erro: 'O campo "plataformaId" é obrigatório.' })
  }

  await prisma.jogoPlataforma.create({
    data: { jogoId, plataformaId }
  })

  const jogo = await prisma.jogo.findUnique({
    where: { id: jogoId },
    include: {
      genero: true,
      plataformas: { include: { plataforma: true } }
    }
  })

  return res.status(201).json(jogo)
})

// DELETE /jogos/:id/plataformas/:plataformaId - Remover relação jogo-plataforma
router.delete('/:id/plataformas/:plataformaId', async (req, res) => {
  const jogoId = Number(req.params.id)
  const plataformaId = Number(req.params.plataformaId)

  await prisma.jogoPlataforma.delete({
    where: { jogoId_plataformaId: { jogoId, plataformaId } }
  })

  return res.status(204).send()
})

export default router
