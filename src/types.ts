// types.ts
import { Type } from '@sinclair/typebox';

export const ModelConfig = Type.Object({
  epochs: Type.Integer({ minimum: 1 }),
  batch_size: Type.Integer({ minimum: 1 }),
  learning_rate: Type.Float(),
  eval_interval: Type.Integer({ minimum: 1 }),
});

export const ModelMetrics = Type.Object({
  accuracy: Type.Float(),
  f1: Type.Float(),
  precision: Type.Float(),
  recall: Type.Float(),
  loss: Type.Float(),
  mean_squared_error: Type.Float(),
});

export const ModelInput = Type.Object({
  data: Type.Array(
    Type.Object({
      features: Type.Array(Type.String()),
      target: Type.String(),
    })
  ),
  config: ModelConfig,
});

export const ModelOutput = Type.Object({
  metrics: ModelMetrics,
  model: Type.String(),
});

export const ModelTrainingRequest = Type.Object({
  model_input: ModelInput,
  config: ModelConfig,
});

export const ModelTrainingResponse = Type.Object({
  model_output: ModelOutput,
});

export const ModelPredictionRequest = Type.Object({
  model_input: ModelInput,
  model_id: Type.String(),
});