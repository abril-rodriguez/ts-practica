# ts-practica

![Tests](https://github.com/abril-rodriguez/ts-practica/actions/workflows/test.yml/badge.svg)

Ejercicios de TypeScript que resolví como base para automatizar tests con **Playwright + TypeScript**. Vengo de automatizar con Cypress en JavaScript, y este repo es el primer paso de mi plan de estudio de QA Automation: tipos, narrowing, modelado de datos y tests unitarios con Vitest.

## Stack

- **TypeScript** en modo `strict`
- **Vitest** para los tests
- **GitHub Actions** para correr el chequeo de tipos y los tests en cada push y PR

## Cómo correrlo

Requisitos: Node.js LTS.

```bash
git clone https://github.com/abril-rodriguez/ts-practica.git
cd ts-practica
npm install
```

| Comando              | Qué hace                                      |
| -------------------- | --------------------------------------------- |
| `npm test`           | Corre todos los tests una vez                 |
| `npm run test:watch` | Corre los tests en modo watch mientras editás |
| `npm run typecheck`  | Chequea los tipos con `tsc` sin compilar      |

## Estructura

```
ts-practica/
├── exercism/     # Ejercicios del track de TypeScript de Exercism, con sus tests
├── propios/      # Ejercicios propios orientados a testing, con tests escritos por mí
├── tsconfig.json
└── vitest.config.ts
```

## Ejercicios

### Exercism

Del [track de TypeScript de Exercism](https://exercism.org/tracks/typescript). Los tests vienen de Exercism, adaptados de Jest a Vitest.

| Ejercicio          | Qué practiqué                                               |
| ------------------ | ----------------------------------------------------------- |
| Hello World        | Estructura de un ejercicio y cómo corren los tests          |
| Two Fer            | Parámetros opcionales y valores por defecto                 |
| Resistor Color     | Arrays tipados y `as const`                                 |
| Resistor Color Duo | Tipos derivados de un array con `typeof`                    |
| Leap               | Lógica booleana y tipos de retorno explícitos               |
| RNA Transcription  | Tipos literales y manejo de errores ante entradas inválidas |
| Space Age          | Objetos tipados con `Record`                                |

### Propios

Ejercicios pensados para lo que después uso en automatización: modelar datos de prueba y tipar respuestas de APIs.

| Ejercicio          | Qué practiqué                                                                            |
| ------------------ | ---------------------------------------------------------------------------------------- |
| Usuario            | `interface`, propiedades opcionales y uniones de literales (`"admin" \| "cliente"`)      |
| Narrowing          | Distinguir `string \| number \| null` sin usar `any`                                     |
| Resultado          | Uniones discriminadas para tipar respuestas exitosas y con error                         |
| Pedido             | Objetos anidados, arrays tipados y cálculo de totales                                    |
| Validador de email | Casos borde con tests parametrizados (`it.each`), al estilo de partición de equivalencia |

## Qué aprendí

- `strict: true` detecta errores que en JavaScript aparecerían recién en tiempo de ejecución.
- Las uniones discriminadas son una buena forma de tipar respuestas de API, que después voy a validar en tests de Playwright.
- Pensar los casos borde antes de escribir la función hace que los tests salgan más completos.

## Próximos pasos

Este repo es la base del siguiente: una suite E2E con Playwright + TypeScript con Page Object Model, fixtures, API testing y CI.
