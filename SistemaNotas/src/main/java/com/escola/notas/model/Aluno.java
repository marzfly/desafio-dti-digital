package com.escola.notas.model;

public class Aluno {

    private String nome;

    private int nota1;
    private int nota2;
    private int nota3;
    private int nota4;
    private int nota5;

    private int freq1;
    private int freq2;
    private int freq3;
    private int freq4;
    private int freq5;

    public Aluno() {}

    public String getNome() {
        return nome;
    }

    public int getNota1() { return nota1; }
    public int getNota2() { return nota2; }
    public int getNota3() { return nota3; }
    public int getNota4() { return nota4; }
    public int getNota5() { return nota5; }

    public int getFreq1() { return freq1; }
    public int getFreq2() { return freq2; }
    public int getFreq3() { return freq3; }
    public int getFreq4() { return freq4; }
    public int getFreq5() { return freq5; }

    public void setNome(String nome) {
        this.nome = nome;
    }

    public void setNota1(int nota1) { this.nota1 = nota1; }
    public void setNota2(int nota2) { this.nota2 = nota2; }
    public void setNota3(int nota3) { this.nota3 = nota3; }
    public void setNota4(int nota4) { this.nota4 = nota4; }
    public void setNota5(int nota5) { this.nota5 = nota5; }

    public void setFreq1(int freq1) { this.freq1 = freq1; }
    public void setFreq2(int freq2) { this.freq2 = freq2; }
    public void setFreq3(int freq3) { this.freq3 = freq3; }
    public void setFreq4(int freq4) { this.freq4 = freq4; }
    public void setFreq5(int freq5) { this.freq5 = freq5; }

    public float getMedia() {
        return (nota1 + nota2 + nota3 + nota4 + nota5) / 5.0f;
    }

    public float getFrequencia() {
        return (freq1 + freq2 + freq3 + freq4 + freq5) / 5.0f;
    }
}
