package com.escola.notas.controller;

import com.escola.notas.model.Aluno;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController

@RequestMapping("/api")

@CrossOrigin(origins = "*")

public class AlunoController {

    private List<Aluno> alunos = new ArrayList<>();
    @PostMapping("/alunos")
    public Map<String, Object> adicionarAluno(@RequestBody Aluno aluno) {

        alunos.add(aluno);

        Map<String, Object> resposta = new HashMap<>();

        resposta.put("mensagem", "Aluno adicionado com sucesso");
        resposta.put("aluno", aluno);
        resposta.put("media", aluno.getMedia());
        resposta.put("frequencia", aluno.getFrequencia());
        return resposta;
    }

    @GetMapping("/alunos")

    public List<Aluno> listarAlunos() {
        return alunos;
    }

    @DeleteMapping("/alunos")

    public Map<String, String> limparAlunos() {

        alunos.clear();

        Map<String, String> resposta = new HashMap<>();
        resposta.put("mensagem", "Lista de alunos limpa");

        return resposta;
    }

    @GetMapping("/relatorios")

    public Map<String, Object> getRelatorios() {

        Map<String, Object> relatorios = new HashMap<>();

        if (alunos.isEmpty()) {
            relatorios.put("mensagem", "Nenhum aluno cadastrado");
            return relatorios;
        }

        float[] mediaDisciplinas = new float[5];
        for (Aluno a : alunos) {
            mediaDisciplinas[0] += a.getNota1();
            mediaDisciplinas[1] += a.getNota2();
            mediaDisciplinas[2] += a.getNota3();
            mediaDisciplinas[3] += a.getNota4();
            mediaDisciplinas[4] += a.getNota5();
        }

        for (int i = 0; i < 5; i++) {
            mediaDisciplinas[i] /= alunos.size();
        }

        relatorios.put("mediaDisciplinas", mediaDisciplinas);

        float somaMedias = 0;

        for (Aluno a : alunos) {
            somaMedias += a.getMedia(); 
        }
        float mediaGeral = somaMedias / alunos.size();
        relatorios.put("mediaGeral", mediaGeral);

        List<String> baixaFrequencia = new ArrayList<>();

        for (Aluno a : alunos) {
            if (a.getFrequencia() < 75) { 
                baixaFrequencia.add(a.getNome());
            }
        }

        relatorios.put("baixaFrequencia", baixaFrequencia);

        List<String> acimaMedia = new ArrayList<>();

        for (Aluno a : alunos) {
            if (a.getMedia() > mediaGeral) {
                acimaMedia.add(a.getNome());
            }
        }

        relatorios.put("acimaMedia", acimaMedia);

        return relatorios;
    }
}
