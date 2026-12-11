import { motion } from 'framer-motion';

const labels = [
  'Python',
  'Pandas',
  'NumPy',
  'Scikit-learn',
  'Random Forest',
  'XGBoost',
  'SHAP',
  'Feature Engineering',
  'Model Evaluation',
  'Causal Inference',
];

export default function Research() {
  return (
    <section id="research" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight">Research</h2>

          <h3 className="mt-8 font-semibold text-base sm:text-lg">
            Machine Learning and Causal Inference for Food Price Forecasting and Market Shock
            Analysis in Bangladesh
          </h3>
          <p className="mt-1.5 text-sm sm:text-base text-current/70 opacity-80 font-light">
            BRAC University · 2026
          </p>

          <p className="mt-6 text-current/75 opacity-90 leading-relaxed text-base sm:text-lg font-light">
            Conducted undergraduate research combining machine learning and causal inference to investigate food price dynamics in Bangladesh, focusing on predictive forecasting and the effects of market shocks. Developed predictive models using Random Forest and XGBoost, incorporating historical prices, inflation indicators, market shock intensity, mobility patterns, and temporal and district-level variables through Python-based data preprocessing and feature engineering. Applied SHAP-based explainability to interpret model predictions and examine feature contributions, while exploring causal inference methodologies to investigate the relationship between market shocks and food price movements. The research combined predictive modeling and causal analysis to better understand food price behavior in Bangladesh.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {labels.map((l) => (
              <span
                key={l}
                className="rounded-md bg-white/5 border border-white/10 px-2 py-1 text-[11px] font-mono text-current/70"
              >
                {l}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
