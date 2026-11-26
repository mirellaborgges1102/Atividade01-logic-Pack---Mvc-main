import { Router } from 'express';
import {
    getProfessores,
    getProfessoresPorSala,
    getProfessorPorCpf,
    getProfessorMaiorBolsa,
    getProfessorPorCurso,
    postProfessor,
    putProfessor,
    deleteProfessor
} from '../controllers/professoresControllers.js';

const router = Router();

router.get('/professores', getProfessores);
router.get('/professores/cpf/:cpf', getProfessorPorCpf);
router.get('/professores/sala/:sala', getProfessoresPorSala);
router.get('/professores/maior-bolsa', getProfessorMaiorBolsa);
router.get('/professores/curso', getProfessorPorCurso);
router.post('/professores', postProfessor);
router.put('/professores/:cpf', putProfessor);
router.delete('/professores/:cpf', deleteProfessor);

export default router;
