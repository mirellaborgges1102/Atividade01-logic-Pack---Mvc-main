import { professores } from '../models/professoresModels.js';


export const getProfessores = (req, res) => {
  res.status(200).json(professores);
};


export const getProfessorPorCpf = (req, res) => {
  const cpf = req.params.cpf.trim();
  const professor = professores.find( p => p.CPF === cpf );
  if (professor) {
    res.status(200).json(professor);
  } else {
    res.status(404).json({ mensagem: "Professor não encontrado" });
  }
};


export const getProfessoresPorSala = (req, res) => {
  const sala = req.params.sala.trim();
  const professoresSala = professores.filter( p => p.sala.toLowerCase() === sala.toLowerCase() );
  if (professoresSala.length > 0) {
    res.status(200).json(professoresSala);
  } else {
    res.status(404).json({ mensagem: "Nenhum professor encontrado nessa sala" });
  }
};


export const getProfessorMaiorBolsa = (req, res) => {
  const professor = professores.reduce( (maior, p) => p.Bolsa > maior.Bolsa ? p : maior );
  res.status(200).json(professor);
};


export const getProfessorPorCurso = (req, res) => {
  const curso = req.params.curso.trim();
  const professoresCurso = professores.filter( p => p.curso.toLowerCase() === curso.toLowerCase() );
  if (professoresCurso.length > 0) {
    res.status(200).json(professoresCurso);
  } else {
    res.status(404).json({ mensagem: "Nenhum professor encontrado nesse curso" });
  }
};

export const postProfessor = (req, res) => {
  const { professor, CPF, sala, curso, Bolsa } = req.body;
  if (!professor || !CPF || !sala || !curso || Bolsa === undefined) {
    return res.status(400).json({ mensagem: "Todos os campos são obrigatórios" });
  }
  const cpfExistente = professores.find( p => p.CPF === CPF );
  if (cpfExistente) {
    return res.status(400).json({ mensagem: "Esse CPF já está cadastrado" });
  }
  const novoProfessor = { professor, CPF, sala, curso, Bolsa: parseFloat(Bolsa) };
  professores.push(novoProfessor);
  res.status(201).json(novoProfessor);
};


export const putProfessor = (req, res) => {
  const cpf = req.params.cpf;
  const { professor, sala, curso, Bolsa } = req.body;
  const index = professores.findIndex( p => p.CPF === cpf );
  if (index === -1) {
    return res.status(404).json({ mensagem: "Professor não encontrado" });
  }
  if (!professor || !sala || !curso || Bolsa === undefined) {
    return res.status(400).json({ mensagem: "Todos os campos são obrigatórios" });
  }
  professores[index] = { professor, CPF: cpf, sala, curso, Bolsa: parseFloat(Bolsa) };
  res.status(200).json(professores[index]);
};


export const deleteProfessor = (req, res) => {
  const cpf = req.params.cpf;
  const index = professores.findIndex( p => p.CPF === cpf );
  if (index === -1) {
    return res.status(404).json({ mensagem: "Professor não encontrado" });
  }
  const professorRemovido = professores.splice(index, 1);
  res.status(200).json({ mensagem: "Professor removido com sucesso", professor: professorRemovido[0] });
};
