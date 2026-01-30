import {
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

const s3Client = new S3Client({
  region: process.env.S3REGION,
  credentials: {
    accessKeyId: process.env.S3ACCESS_KEY_ID,
    secretAccessKey: process.env.S3SECRET_ACCESS_KEY,
  },
});

const getUploadUrl = async (req, res, next) => {
  const { folderName, fileName, contentType } = req.body;
  try {
    const command = new PutObjectCommand({
      Bucket: process.env.S3BUCKET_NAME,
      Key: `${folderName}/${fileName}`,
      ContentType: contentType,
    });
    const url = await getSignedUrl(s3Client, command, { expiresIn: 600 });
    res.json({ url });
  } catch (error) {
    console.log(error.message);
    return next([500, error.message]);
  }
};
const getObjectUrl = async (req, res, next) => {
  const { key } = req.body;
  try {
    const command = new GetObjectCommand({
      Bucket: process.env.S3BUCKET_NAME,
      Key: key,
    });
    const url = await getSignedUrl(s3Client, command);
    res.json({ url });
  } catch (error) {
    console.log(error.message);

    return next([500, error.message]);
  }
};

const getUploadUrls = async (req, res, next) => {};

export { getUploadUrl, getUploadUrls, getObjectUrl };
