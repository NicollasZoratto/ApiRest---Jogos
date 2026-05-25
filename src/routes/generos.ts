import { Router } from 'express'
import { PrismaClient } from '@prisma/client'

const router = Router()
const prisma = new PrismaClient()

// POST /generos - Cadastrar gênero
router.post('/', async (req, res) => {
  const { nome } = req.body

  if (!nome) {
    return res.status(400).json({ erro: 'O campo "nome" é obrigatório.' })
  }

  const genero = await prisma.genero.create({
    data: { nome }
  })

  return res.status(201).json(genero)
})

// GET /generos - Listar todos os gêneros
router.get('/', async (req, res) => {
  const generos = await prisma.genero.findMany()
  return res.json(generos)
})

// GET /generos/:id - Buscar gênero por ID
router.get('/:id', async (req, res) => {
  const id = Number(req.params.id)

  const genero = await prisma.genero.findUnique({
    where: { id }
  })

  if (!genero) {
    return res.status(404).json({ erro: 'Gênero não encontrado.' })
  }

  return res.json(genero)
})

export default router
