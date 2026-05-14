'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Download, FileText, HelpCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  Document, Page, Text, View, StyleSheet, PDFViewer, PDFDownloadLink, Font,
} from '@react-pdf/renderer';

const questionPapers: Record<string, {
  subject: string;
  exam: string;
  year: string;
  duration: string;
  maxMarks: string;
  sections: { title: string; instruction: string; questions: { no: string; text: string; marks: string }[] }[];
}> = {
  'Applied Mathematics–I': {
    subject: 'Applied Mathematics – I',
    exam: 'End Semester Examination',
    year: '2024',
    duration: '3 Hours',
    maxMarks: '80',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt all questions. Each question carries 6 marks.',
        questions: [
          { no: '1', text: "State and prove Rolle's theorem with geometric interpretation.", marks: '6' },
          { no: '2', text: "Explain Taylor's theorem with Lagrange's form of remainder.", marks: '6' },
          { no: '3', text: 'Define Jacobian and explain its applications.', marks: '6' },
          { no: '4', text: 'Explain exact differential equations and integrating factor.', marks: '6' },
          { no: '5', text: 'Derive expression for curvature and radius of curvature.', marks: '6' },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt any three questions. Each question carries 10 marks.',
        questions: [
          { no: '6', text: 'Expand e\u02e3 cos x using Taylor series up to 4 terms.', marks: '10' },
          { no: '7', text: 'Solve: dy/dx + y tan x = sin x', marks: '10' },
          { no: '8', text: 'Evaluate: \u222b\u2080\u00b9 x\u00b2 ln x dx', marks: '10' },
          { no: '9', text: 'Find maxima and minima of x\u00b3 \u2212 3x\u00b2 + 2x + 1.', marks: '10' },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt any two questions. Each question carries 15 marks.',
        questions: [
          { no: '10', text: 'Solve second-order differential equation using operator method.', marks: '15' },
          { no: '11', text: "Verify Green's theorem for given function and region.", marks: '15' },
        ],
      },
    ],
  },
  'Object Oriented Programming (C++/Java)': {
    subject: 'Advanced Java Programming',
    exam: 'End Semester Examination',
    year: '2024',
    duration: '3 Hours',
    maxMarks: '80',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt all questions. Each question carries 6 marks.',
        questions: [
          { no: '1', text: 'Explain JVM architecture and memory areas.', marks: '6' },
          { no: '2', text: 'Define threads and explain thread lifecycle.', marks: '6' },
          { no: '3', text: 'Explain exception handling with types of exceptions.', marks: '6' },
          { no: '4', text: 'Describe Java Collections Framework.', marks: '6' },
          { no: '5', text: 'What is JDBC? Explain its components.', marks: '6' },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt any three questions. Each question carries 10 marks.',
        questions: [
          { no: '6', text: 'Write a multithreaded program with synchronization.', marks: '10' },
          { no: '7', text: 'Explain file handling in Java with example.', marks: '10' },
          { no: '8', text: 'Develop GUI application using Swing/AWT.', marks: '10' },
          { no: '9', text: 'Explain socket programming and networking in Java.', marks: '10' },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt any two questions. Each question carries 15 marks.',
        questions: [
          { no: '10', text: 'Design client-server application using Java sockets.', marks: '15' },
          { no: '11', text: 'Explain garbage collection and memory management in Java.', marks: '15' },
        ],
      },
    ],
  },
  'Database Management Systems (DBMS)': {
    subject: 'Database Management Systems (DBMS)',
    exam: 'End Semester Examination',
    year: '2024',
    duration: '3 Hours',
    maxMarks: '80',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt all 5 questions. Each question carries 6 marks.',
        questions: [
          { no: '1', text: 'Explain ACID properties with suitable examples.', marks: '6' },
          { no: '2', text: 'Differentiate between 2NF, 3NF, and BCNF with examples.', marks: '6' },
          { no: '3', text: 'Define transaction and explain its states.', marks: '6' },
          { no: '4', text: 'What is indexing? Explain primary and secondary indexing.', marks: '6' },
          { no: '5', text: 'Explain ER model with different types of constraints.', marks: '6' },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt any 3 questions. Each question carries 8 marks.',
        questions: [
          { no: '6', text: 'Convert a given ER diagram into relational schema with keys.', marks: '8' },
          { no: '7', text: 'Explain normalization process with suitable example up to BCNF.', marks: '8' },
          { no: '8', text: 'Discuss deadlock detection and prevention techniques.', marks: '8' },
          { no: '9', text: 'Write SQL queries for joins, grouping, and nested queries.', marks: '8' },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt any 2 questions. Each question carries 8 marks.',
        questions: [
          { no: '10', text: 'Design a database system for a university with constraints.', marks: '8' },
          { no: '11', text: 'Explain serializability and transaction scheduling in detail.', marks: '8' },
        ],
      },
    ],
  },
  'Data Structures & Algorithms': {
    subject: 'Data Structures & Algorithms',
    exam: 'End Semester Examination',
    year: '2024',
    duration: '3 Hours',
    maxMarks: '80',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt all questions. Each question carries 6 marks.',
        questions: [
          { no: '1', text: 'Define stack and queue.', marks: '6' },
          { no: '2', text: 'Explain linked list types.', marks: '6' },
          { no: '3', text: 'Define tree and graph.', marks: '6' },
          { no: '4', text: 'Explain recursion.', marks: '6' },
          { no: '5', text: 'Define hashing.', marks: '6' },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt any three questions. Each question carries 10 marks.',
        questions: [
          { no: '6', text: 'Implement stack using array and linked list.', marks: '10' },
          { no: '7', text: 'Explain tree traversal techniques.', marks: '10' },
          { no: '8', text: 'Compare sorting algorithms with complexity.', marks: '10' },
          { no: '9', text: 'Explain hashing techniques and collision handling.', marks: '10' },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt any two questions. Each question carries 15 marks.',
        questions: [
          { no: '10', text: 'Design AVL tree and perform rotations.', marks: '15' },
          { no: '11', text: 'Solve graph problem using BFS/DFS.', marks: '15' },
        ],
      },
    ],
  },
  'Object Oriented Programming (C++/Java)': {
    subject: 'Object-Oriented Programming (C++)',
    exam: 'End Semester Examination',
    year: '2024',
    duration: '3 Hours',
    maxMarks: '80',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt all questions. Each question carries 6 marks.',
        questions: [
          { no: '1', text: 'Define OOP principles (encapsulation, inheritance, polymorphism).', marks: '6' },
          { no: '2', text: 'Explain constructors and destructors.', marks: '6' },
          { no: '3', text: 'Define operator overloading.', marks: '6' },
          { no: '4', text: 'Explain function overloading.', marks: '6' },
          { no: '5', text: 'Define virtual functions.', marks: '6' },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt any three questions. Each question carries 10 marks.',
        questions: [
          { no: '6', text: 'Write program using inheritance (single/multiple).', marks: '10' },
          { no: '7', text: 'Implement polymorphism using function overloading.', marks: '10' },
          { no: '8', text: 'Explain operator overloading with program.', marks: '10' },
          { no: '9', text: 'Implement file handling in C++.', marks: '10' },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt any two questions. Each question carries 15 marks.',
        questions: [
          { no: '10', text: 'Design class hierarchy for real-world system.', marks: '15' },
          { no: '11', text: 'Explain runtime polymorphism with program.', marks: '15' },
        ],
      },
    ],
  },
  'Digital Electronics': {
    subject: 'Digital Electronics',
    exam: 'End Semester Examination',
    year: '2024',
    duration: '3 Hours',
    maxMarks: '80',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt all questions. Each question carries 6 marks.',
        questions: [
          { no: '1', text: 'Define logic gates and truth tables.', marks: '6' },
          { no: '2', text: 'Explain Boolean algebra laws.', marks: '6' },
          { no: '3', text: 'Define flip-flops.', marks: '6' },
          { no: '4', text: 'What is multiplexer?', marks: '6' },
          { no: '5', text: 'Explain number systems.', marks: '6' },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt any three questions. Each question carries 10 marks.',
        questions: [
          { no: '6', text: 'Simplify Boolean expressions using K-map.', marks: '10' },
          { no: '7', text: 'Design combinational circuits.', marks: '10' },
          { no: '8', text: 'Explain sequential circuits with flip-flops.', marks: '10' },
          { no: '9', text: 'Analyze counters and registers.', marks: '10' },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt any two questions. Each question carries 15 marks.',
        questions: [
          { no: '10', text: 'Design ALU or digital system.', marks: '15' },
          { no: '11', text: 'Solve logic circuit problems.', marks: '15' },
        ],
      },
    ],
  },
  'Engineering Chemistry': {
    subject: 'Engineering Chemistry',
    exam: 'End Semester Examination',
    year: '2024',
    duration: '3 Hours',
    maxMarks: '80',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt all questions. Each question carries 6 marks.',
        questions: [
          { no: '1', text: 'Define electrochemistry and Nernst equation.', marks: '6' },
          { no: '2', text: 'Explain types of corrosion.', marks: '6' },
          { no: '3', text: 'Define polymers and classification.', marks: '6' },
          { no: '4', text: 'Explain water hardness.', marks: '6' },
          { no: '5', text: 'Define fuels and calorific value.', marks: '6' },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt any three questions. Each question carries 10 marks.',
        questions: [
          { no: '6', text: 'Explain electrochemical cells with examples.', marks: '10' },
          { no: '7', text: 'Discuss corrosion mechanisms and prevention.', marks: '10' },
          { no: '8', text: 'Explain polymerization techniques.', marks: '10' },
          { no: '9', text: 'Analyze water treatment methods.', marks: '10' },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt any two questions. Each question carries 15 marks.',
        questions: [
          { no: '10', text: 'Explain spectroscopy techniques.', marks: '15' },
          { no: '11', text: 'Analyze fuel combustion and energy sources.', marks: '15' },
        ],
      },
    ],
  },
  'Engineering Mathematics II': {
    subject: 'Engineering Mathematics – II',
    exam: 'End Semester Examination',
    year: '2024',
    duration: '3 Hours',
    maxMarks: '80',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt all questions. Each question carries 6 marks.',
        questions: [
          { no: '1', text: 'Define Laplace Transform and state its properties.', marks: '6' },
          { no: '2', text: 'Explain inverse Laplace Transform with example.', marks: '6' },
          { no: '3', text: 'Define Fourier series and Dirichlet conditions.', marks: '6' },
          { no: '4', text: 'Explain eigenvalues and eigenvectors.', marks: '6' },
          { no: '5', text: 'Define convolution theorem.', marks: '6' },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt any three questions. Each question carries 10 marks.',
        questions: [
          { no: '6', text: 'Solve using Laplace Transform: d²y/dt² + y = sin t', marks: '10' },
          { no: '7', text: 'Expand a periodic function using Fourier series.', marks: '10' },
          { no: '8', text: 'Solve system of linear equations using matrix method.', marks: '10' },
          { no: '9', text: 'Apply convolution theorem to solve integral.', marks: '10' },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt any two questions. Each question carries 15 marks.',
        questions: [
          { no: '10', text: 'Solve boundary value problem using differential equations.', marks: '15' },
          { no: '11', text: 'Apply Laplace transform in electrical circuit analysis.', marks: '15' },
        ],
      },
    ],
  },
  'Computer Organization & Architecture': {
    subject: 'Computer Organization & Architecture',
    exam: 'End Semester Examination',
    year: '2024',
    duration: '3 Hours',
    maxMarks: '80',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt all questions. Each question carries 6 marks.',
        questions: [
          { no: '1', text: 'Explain Von Neumann architecture with diagram.', marks: '6' },
          { no: '2', text: 'Describe instruction cycle and timing diagram.', marks: '6' },
          { no: '3', text: 'Explain cache memory and mapping techniques.', marks: '6' },
          { no: '4', text: 'Compare RISC and CISC architectures.', marks: '6' },
          { no: '5', text: 'Explain addressing modes with examples.', marks: '6' },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt any three questions. Each question carries 10 marks.',
        questions: [
          { no: '6', text: 'Explain pipelining and pipeline hazards.', marks: '10' },
          { no: '7', text: 'Analyze memory hierarchy and performance.', marks: '10' },
          { no: '8', text: 'Explain register transfer and micro-operations.', marks: '10' },
          { no: '9', text: 'Describe control unit (hardwired vs microprogrammed).', marks: '10' },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt any two questions. Each question carries 15 marks.',
        questions: [
          { no: '10', text: 'Explain virtual memory with paging and segmentation.', marks: '15' },
          { no: '11', text: 'Analyze I/O techniques: programmed, interrupt-driven, DMA.', marks: '15' },
        ],
      },
    ],
  },
  'Programming for Problem Solving (C)': {
    subject: 'Programming for Problem Solving (C)',
    exam: 'End Semester Examination',
    year: '2024',
    duration: '3 Hours',
    maxMarks: '80',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt all questions. Each question carries 6 marks.',
        questions: [
          { no: '1', text: 'Explain algorithm design principles with example.', marks: '6' },
          { no: '2', text: 'Define data types and operators in programming.', marks: '6' },
          { no: '3', text: 'Explain control structures (loops, conditions).', marks: '6' },
          { no: '4', text: 'Describe functions and recursion.', marks: '6' },
          { no: '5', text: 'Explain file handling and memory management.', marks: '6' },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt any three questions. Each question carries 10 marks.',
        questions: [
          { no: '6', text: 'Write program to implement binary search.', marks: '10' },
          { no: '7', text: 'Write program for matrix multiplication using functions.', marks: '10' },
          { no: '8', text: 'Implement file handling for storing student data.', marks: '10' },
          { no: '9', text: 'Write recursive program for factorial and Fibonacci.', marks: '10' },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt any two questions. Each question carries 15 marks.',
        questions: [
          { no: '10', text: 'Design algorithm and program for sorting using pointers.', marks: '15' },
          { no: '11', text: 'Analyze time complexity of iterative and recursive solutions.', marks: '15' },
        ],
      },
    ],
  },
  'Basic Electrical Engineering': {
    subject: 'Basic Electrical Engineering & Electronics',
    exam: 'End Semester Examination',
    year: '2024',
    duration: '3 Hours',
    maxMarks: '80',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt all questions. Each question carries 6 marks.',
        questions: [
          { no: '1', text: "State and explain Kirchhoff's laws with examples.", marks: '6' },
          { no: '2', text: "Derive Thevenin's theorem.", marks: '6' },
          { no: '3', text: 'Explain phasor representation of AC signals.', marks: '6' },
          { no: '4', text: 'Define power factor and its significance.', marks: '6' },
          { no: '5', text: 'Explain working of PN junction diode.', marks: '6' },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt any three questions. Each question carries 10 marks.',
        questions: [
          { no: '6', text: 'Solve RLC series circuit and derive resonance condition.', marks: '10' },
          { no: '7', text: 'Analyze three-phase star and delta connections.', marks: '10' },
          { no: '8', text: 'Explain working of single-phase transformer with equations.', marks: '10' },
          { no: '9', text: 'Describe characteristics of BJT and its applications.', marks: '10' },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt any two questions. Each question carries 15 marks.',
        questions: [
          { no: '10', text: 'Solve circuit using mesh and nodal analysis.', marks: '15' },
          { no: '11', text: 'Explain semiconductor devices and rectifiers.', marks: '15' },
        ],
      },
    ],
  },
  'Engineering Physics': {
    subject: 'Engineering Physics',
    exam: 'End Semester Examination',
    year: '2024',
    duration: '3 Hours',
    maxMarks: '80',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt all questions. Each question carries 6 marks.',
        questions: [
          { no: '1', text: 'Derive expression for energy of simple harmonic motion.', marks: '6' },
          { no: '2', text: 'Explain interference of light and conditions for maxima/minima.', marks: '6' },
          { no: '3', text: 'Distinguish between Fresnel and Fraunhofer diffraction.', marks: '6' },
          { no: '4', text: 'Define polarization and explain types.', marks: '6' },
          { no: '5', text: 'Explain concept of population inversion in lasers.', marks: '6' },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt any three questions. Each question carries 10 marks.',
        questions: [
          { no: '6', text: 'Derive wave equation for plane progressive waves.', marks: '10' },
          { no: '7', text: "Explain Newton's rings and derive radius formula.", marks: '10' },
          { no: '8', text: 'Derive numerical aperture of optical fiber.', marks: '10' },
          { no: '9', text: 'Explain motion of electron in crossed electric and magnetic fields.', marks: '10' },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt any two questions. Each question carries 15 marks.',
        questions: [
          { no: '10', text: 'Derive intensity distribution for single slit diffraction.', marks: '15' },
          { no: '11', text: 'Explain working of He-Ne laser with diagram.', marks: '15' },
        ],
      },
    ],
  },
  'Engineering Mathematics I': {
    subject: 'Engineering Mathematics – I',
    exam: 'End Semester Examination',
    year: '2024',
    duration: '3 Hours',
    maxMarks: '80',
    sections: [
      {
        title: 'Section A',
        instruction: 'Attempt all questions. Each question carries 6 marks.',
        questions: [
          { no: '1', text: "State and prove Rolle's theorem with geometric interpretation.", marks: '6' },
          { no: '2', text: "Explain Taylor's theorem with Lagrange's form of remainder.", marks: '6' },
          { no: '3', text: 'Define Jacobian and explain its applications.', marks: '6' },
          { no: '4', text: 'Explain exact differential equations and integrating factor.', marks: '6' },
          { no: '5', text: 'Derive expression for curvature and radius of curvature.', marks: '6' },
        ],
      },
      {
        title: 'Section B',
        instruction: 'Attempt any three questions. Each question carries 10 marks.',
        questions: [
          { no: '6', text: 'Expand e\u02e3 cos x using Taylor series up to 4 terms.', marks: '10' },
          { no: '7', text: 'Solve: dy/dx + y tan x = sin x', marks: '10' },
          { no: '8', text: 'Evaluate: \u222b\u2080\u00b9 x\u00b2 ln x dx', marks: '10' },
          { no: '9', text: 'Find maxima and minima of x\u00b3 \u2212 3x\u00b2 + 2x + 1.', marks: '10' },
        ],
      },
      {
        title: 'Section C',
        instruction: 'Attempt any two questions. Each question carries 15 marks.',
        questions: [
          { no: '10', text: 'Solve second-order differential equation using operator method.', marks: '15' },
          { no: '11', text: "Verify Green's theorem for given function and region.", marks: '15' },
        ],
      },
    ],
  },
};

const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: 'Helvetica', backgroundColor: '#ffffff' },
  header: { borderBottom: '2px solid #1e293b', paddingBottom: 12, marginBottom: 16 },
  university: { fontSize: 13, fontFamily: 'Helvetica-Bold', textAlign: 'center', color: '#0f172a' },
  examTitle: { fontSize: 10, textAlign: 'center', color: '#475569', marginTop: 3 },
  subjectTitle: { fontSize: 14, fontFamily: 'Helvetica-Bold', textAlign: 'center', color: '#1e40af', marginTop: 6 },
  metaRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10 },
  metaText: { fontSize: 9, color: '#334155' },
  metaBold: { fontSize: 9, fontFamily: 'Helvetica-Bold', color: '#0f172a' },
  instructions: { backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: 4, padding: 8, marginBottom: 16 },
  instructionText: { fontSize: 8.5, color: '#475569', lineHeight: 1.5 },
  sectionBox: { marginBottom: 18 },
  sectionHeader: { backgroundColor: '#1e293b', padding: '6 10', borderRadius: 4, marginBottom: 8 },
  sectionTitle: { fontSize: 10, fontFamily: 'Helvetica-Bold', color: '#ffffff', textTransform: 'uppercase', letterSpacing: 1 },
  sectionInstruction: { fontSize: 8.5, color: '#94a3b8', marginTop: 2 },
  questionRow: { flexDirection: 'row', marginBottom: 10, paddingBottom: 8, borderBottom: '1px solid #f1f5f9' },
  qNo: { width: 28, height: 20, backgroundColor: '#eff6ff', borderRadius: 3, alignItems: 'center', justifyContent: 'center', marginRight: 10, marginTop: 1 },
  qNoText: { fontSize: 8.5, fontFamily: 'Helvetica-Bold', color: '#1d4ed8' },
  qText: { flex: 1, fontSize: 9.5, color: '#1e293b', lineHeight: 1.6 },
  marks: { fontSize: 8.5, color: '#64748b', marginLeft: 8, marginTop: 2 },
  footer: { position: 'absolute', bottom: 24, left: 40, right: 40, borderTop: '1px solid #e2e8f0', paddingTop: 8, flexDirection: 'row', justifyContent: 'space-between' },
  footerText: { fontSize: 8, color: '#94a3b8' },
});

function QuestionPaperPDF({ paper }: { paper: typeof questionPapers[string] }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.university}>StudyWise University</Text>
          <Text style={styles.examTitle}>{paper.exam} — {paper.year}</Text>
          <Text style={styles.subjectTitle}>{paper.subject}</Text>
          <View style={styles.metaRow}>
            <Text style={styles.metaText}>Duration: <Text style={styles.metaBold}>{paper.duration}</Text></Text>
            <Text style={styles.metaText}>Maximum Marks: <Text style={styles.metaBold}>{paper.maxMarks}</Text></Text>
          </View>
        </View>

        {/* General instructions */}
        <View style={styles.instructions}>
          <Text style={styles.instructionText}>
            General Instructions:{'\n'}
            1. All questions are compulsory unless stated otherwise.{'\n'}
            2. Write answers clearly and legibly.{'\n'}
            3. Assume suitable data wherever necessary and state it clearly.{'\n'}
            4. Use of scientific calculator is permitted.
          </Text>
        </View>

        {/* Sections */}
        {paper.sections.map((section) => (
          <View key={section.title} style={styles.sectionBox}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <Text style={styles.sectionInstruction}>{section.instruction}</Text>
            </View>
            {section.questions.map((q) => (
              <View key={q.no} style={styles.questionRow}>
                <View style={styles.qNo}>
                  <Text style={styles.qNoText}>Q{q.no}</Text>
                </View>
                <Text style={styles.qText}>{q.text}</Text>
                <Text style={styles.marks}>[{q.marks}M]</Text>
              </View>
            ))}
          </View>
        ))}

        {/* Footer */}
        <View style={styles.footer} fixed>
          <Text style={styles.footerText}>StudyWise — {paper.subject}</Text>
          <Text style={styles.footerText} render={({ pageNumber, totalPages }) => `Page ${pageNumber} of ${totalPages}`} />
        </View>
      </Page>
    </Document>
  );
}

export default function QuestionPaperPage() {
  const params = useParams();
  const subjectName = decodeURIComponent(params.subject as string);
  const paper = questionPapers[subjectName];
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-4 py-8">
      <div className="max-w-5xl mx-auto space-y-5">

        {/* Top bar */}
        <div className="flex items-center justify-between">
          <Link
            href={`/dashboard/subject/${encodeURIComponent(subjectName)}`}
            className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>

          {mounted && paper && (
            <PDFDownloadLink
              document={<QuestionPaperPDF paper={paper} />}
              fileName={`${paper.subject.replace(/\s+/g, '_')}_Question_Paper.pdf`}
            >
              {({ loading }) => (
                <button className="flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-4 py-2 text-sm font-medium text-white transition-all shadow-lg shadow-blue-500/20">
                  <Download className="h-4 w-4" />
                  {loading ? 'Preparing...' : 'Download PDF'}
                </button>
              )}
            </PDFDownloadLink>
          )}
        </div>

        {/* Header card */}
        <div className="rounded-2xl border border-slate-700/50 bg-slate-800/40 p-5 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-500/10 border border-orange-500/20 shrink-0">
            <FileText className="h-6 w-6 text-orange-400" />
          </div>
          <div>
            <p className="text-xs text-slate-500 uppercase tracking-widest">Previous Year Questions</p>
            <h1 className="text-xl font-bold text-white mt-0.5">{paper?.subject ?? subjectName}</h1>
            {paper && (
              <p className="text-xs text-slate-400 mt-1">
                {paper.exam} · {paper.year} · {paper.duration} · Max Marks: {paper.maxMarks}
              </p>
            )}
          </div>
        </div>

        {/* No paper */}
        {!paper && (
          <div className="rounded-2xl border border-slate-700/50 bg-slate-800/40 p-10 text-center">
            <HelpCircle className="h-10 w-10 text-slate-600 mx-auto mb-3" />
            <p className="text-slate-400 text-sm">No question paper available for <span className="text-white font-medium">{subjectName}</span> yet.</p>
          </div>
        )}

        {/* PDF Viewer */}
        {mounted && paper && (
          <div className="rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl" style={{ height: '80vh' }}>
            <PDFViewer width="100%" height="100%" showToolbar>
              <QuestionPaperPDF paper={paper} />
            </PDFViewer>
          </div>
        )}

      </div>
    </div>
  );
}
