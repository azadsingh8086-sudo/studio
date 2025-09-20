export type Topic = {
  name: string;
  slug: string;
};

export type TopicCategory = {
  name:string;
  topics: Topic[];
};

export const TOPICS_DATA: TopicCategory[] = [
  {
    name: "Core Concepts",
    topics: [
      { name: "Neural Network", slug: "neural-network" },
      { name: "Backpropagation", slug: "backpropagation" },
      { name: "Activation Function", slug: "activation-function" },
      { name: "Gradient Descent", slug: "gradient-descent" },
      { name: "Overfitting", slug: "overfitting" },
    ],
  },
  {
    name: "Convolutional Neural Networks (CNNs)",
    topics: [
      { name: "Convolutional Layer", slug: "convolutional-layer" },
      { name: "Pooling Layer", slug: "pooling-layer" },
      { name: "LeNet-5", slug: "lenet-5" },
      { name: "AlexNet", slug: "alexnet" },
      { name: "ResNet", slug: "resnet" },
    ],
  },
  {
    name: "Recurrent Neural Networks (RNNs)",
    topics: [
      { name: "Long Short-Term Memory (LSTM)", slug: "lstm" },
      { name: "Gated Recurrent Unit (GRU)", slug: "gru" },
      { name: "Sequence-to-Sequence Models", slug: "sequence-to-sequence" },
      { name: "Attention Mechanism", slug: "attention-mechanism" },
    ],
  },
  {
    name: "Reinforcement Learning",
    topics: [
      { name: "Q-Learning", slug: "q-learning" },
      { name: "Deep Q-Network (DQN)", slug: "deep-q-network" },
      { name: "Policy Gradients", slug: "policy-gradients" },
      { name: "Actor-Critic Methods", slug: "actor-critic-methods" },
    ],
  },
  {
    name: "Advanced Architectures",
    topics: [
      { name: "Transformers", slug: "transformers" },
      { name: "BERT", slug: "bert" },
      { name: "GPT (Generative Pre-trained Transformer)", slug: "gpt" },
      { name: "Generative Adversarial Networks (GANs)", slug: "generative-adversarial-networks" },
      { name: "Variational Autoencoders (VAEs)", slug: "variational-autoencoders" },
    ],
  },
];
