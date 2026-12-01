import { NextResponse } from 'next/server';
import { modelRegistry } from '@/lib/ai/registry';

export async function GET() {
  try {
    const models = await modelRegistry.getAllModels();

    // An empty catalog means no provider is set up: say so instead of sending an empty list.
    if (models.length === 0) {
      return NextResponse.json(
        { error: 'No AI models are available' },
        { status: 500 }
      );
    }

    const defaultModel = models.find((m) => m.isDefault) || models[0];

    return NextResponse.json({
      models,
      defaultModelId: defaultModel?.id || 'bloom-reason',
      providers: {
        nvidia: modelRegistry.getNvidiaProvider().isConfigured(),
        openrouter: modelRegistry.getOpenRouterProvider().isConfigured(),
      },
    });
  } catch (error: any) {
    console.error('[API /api/ai/models] Error fetching models:', error);
    return NextResponse.json(
      { error: 'Failed to retrieve AI models catalog', details: error?.message },
      { status: 500 }
    );
  }
}
