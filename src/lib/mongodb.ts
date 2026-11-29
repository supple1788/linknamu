import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB ?? "linknamu";

// 개발 중 핫 리로드나 서버리스 환경에서 연결이 계속 새로 생기지 않도록 전역에 캐시합니다.
const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

function getClient(): Promise<MongoClient> | null {
  if (!uri) return null;
  if (!globalForMongo._mongoClientPromise) {
    globalForMongo._mongoClientPromise = new MongoClient(uri).connect();
  }
  return globalForMongo._mongoClientPromise;
}

type ClickDoc = {
  _id: string; // 링크 id
  count: number;
  lastClickedAt: Date;
};

/** 링크별 클릭 수를 { 링크id: 횟수 } 형태로 가져옵니다. DB를 쓸 수 없으면 null을 돌려줍니다. */
export async function getClickCounts(): Promise<Record<string, number> | null> {
  const clientPromise = getClient();
  if (!clientPromise) return null;
  try {
    const client = await clientPromise;
    const docs = await client.db(dbName).collection<ClickDoc>("clicks").find().toArray();
    return Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
  } catch (error) {
    console.error("[linknamu] 클릭 수 조회 실패:", error);
    return null;
  }
}

/** 링크 클릭 수를 1 올립니다. MONGODB_URI가 없으면 아무것도 하지 않습니다. */
export async function incrementClick(linkId: string): Promise<void> {
  const clientPromise = getClient();
  if (!clientPromise) {
    console.warn("[linknamu] MONGODB_URI가 설정되지 않아 클릭 수를 기록하지 않습니다.");
    return;
  }
  const client = await clientPromise;
  await client
    .db(dbName)
    .collection<ClickDoc>("clicks")
    .updateOne(
      { _id: linkId },
      { $inc: { count: 1 }, $set: { lastClickedAt: new Date() } },
      { upsert: true },
    );
}
