import { Router } from 'express'
import { PrismaClient } from '@prisma/client'

const router = Router()
const prisma = new PrismaClient()

// POST /plataformas - Cadastrar plataforma
router.post('/', async (req, res) => {
  const { nome } = req.body

  if (!nome) {
    return res.status(400).json({ erro: 'O campo "nome" é obrigatório.' })
  }

  const plataforma = await prisma.plataforma.create({
    data: { nome }
  })

  return res.status(201).json(plataforma)
})

// GET /plataformas - Listar todas as plataformas
router.get('/', async (req, res) => {
  const plataformas = await prisma.plataforma.findMany()
  return res.json(plataformas)
})

// GET /plataformas/:id - Buscar plataforma por ID
router.get('/:id', async (req, res) => {
  const id = Number(req.params.id)

  const plataforma = await prisma.plataforma.findUnique({
    where: { id }
  })

  if (!plataforma) {
    return res.status(404).json({ erro: 'Plataforma não encontrada.' })
  }

  return res.json(plataforma)
})

export default router
