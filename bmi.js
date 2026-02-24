#!/usr/bin/env node

// bmi - BMI calculator
// Usage: bmi <weight-kg> [height-cm]

const args = process.argv.slice(2);

if (!args[0] || args.includes('--help')) {
  console.log(`bmi ⚖️  - BMI calculator

Usage: bmi <weight-kg> [height-cm]

Examples:
  bmi 70 175
  bmi 70
`);
  process.exit(0);
}

const weight = parseFloat(args[0]);
const height = parseFloat(args[1]);

if (isNaN(weight)) {
  console.log('Invalid weight');
  process.exit(1);
}

let h = height;
if (!h) {
  // Just show weight category info
  console.log('\n⚖️ BMI Categories:\n');
  console.log('  Underweight: < 18.5');
  console.log('  Normal:      18.5 - 24.9');
  console.log('  Overweight:  25 - 29.9');
  console.log('  Obese:       ≥ 30\n');
  process.exit(0);
}

const bmi = weight / ((h / 100) ** 2);
let category, icon;

if (bmi < 18.5) { category = 'Underweight'; icon = '🟡'; }
else if (bmi < 25) { category = 'Normal'; icon = '🟢'; }
else if (bmi < 30) { category = 'Overweight'; icon = '🟠'; }
else { category = 'Obese'; icon = '🔴'; }

console.log(`\n⚖️ BMI: ${bmi.toFixed(1)} (${icon} ${category})\n`);