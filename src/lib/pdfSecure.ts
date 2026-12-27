// DEC-148 (F-96): real PDF password encryption (AES-256, ISO 32000-2
// R=6) and real cryptographic digital signature (PKCS#7 detached),
// fully in the browser. Libraries are lazy-loaded only when these
// tools run, so the main bundle does not grow.
// - @cantoo/pdf-lib: maintained pdf-lib fork with encrypt/decrypt.
// - @signpdf/* + node-forge: placeholder + PKCS#12 signing; self-signed
//   certificate generated locally (integrity proof, not trusted
//   identity — stated honestly in the tool copy).

export interface ProtectOptions {
  userPassword: string;
  ownerPassword?: string;
  allowPrinting: boolean;
  allowCopying: boolean;
}

export async function protectPdf(bytes: Uint8Array, opts: ProtectOptions): Promise<Uint8Array> {
  if (!opts.userPassword) throw new Error('Enter a password to open the PDF.');
  if (opts.ownerPassword && opts.ownerPassword === opts.userPassword) {
    throw new Error('Owner password must differ from the open password, otherwise restrictions do nothing.');
  }
  const { PDFDocument } = await import('@cantoo/pdf-lib');
  let doc;
  try {
    doc = await PDFDocument.load(bytes);
  } catch (err) {
    const msg = err instanceof Error ? err.message : '';
    if (/encrypt|password/i.test(msg)) {
      throw new Error('This PDF is already password-protected. Unlock it first with its password.');
    }
    throw new Error('Could not read this PDF. Choose a valid, unencrypted PDF file.');
  }
  doc.encrypt({
    userPassword: opts.userPassword,
    ownerPassword: opts.ownerPassword || undefined,
    permissions: {
      printing: opts.allowPrinting ? 'highResolution' : false,
      copying: opts.allowCopying,
      modifying: false,
      annotating: false,
      fillingForms: true,
      contentAccessibility: true,
      documentAssembly: false,
    },
  });
  return doc.save();
}

export interface SignOptions {
  name: string;
  reason: string;
  location: string;
}

export async function signPdf(bytes: Uint8Array, opts: SignOptions): Promise<Uint8Array> {
  const name = opts.name.trim();
  if (!name) throw new Error('Enter the signer name for the certificate.');
  const raw = new TextDecoder('latin1').decode(bytes);
  if (raw.includes('/Encrypt')) {
    throw new Error('This PDF is encrypted. A digital signature cannot be added in place; unlock it first.');
  }
  if (raw.includes('/Type /Sig') || raw.includes('/Type/Sig')) {
    throw new Error('This PDF already carries a digital signature. Re-saving would invalidate it, so signing was refused.');
  }

  // @signpdf is Node-first and uses the global Buffer; provide the
  // polyfill inside this lazy chunk only.
  const { Buffer } = await import('buffer');
  (globalThis as unknown as { Buffer: unknown }).Buffer = Buffer;

  const forge = (await import('node-forge')).default;
  const { PDFDocument } = await import('pdf-lib');
  const { pdflibAddPlaceholder } = await import('@signpdf/placeholder-pdf-lib');
  const { SignPdf } = await import('@signpdf/signpdf');
  const { P12Signer } = await import('@signpdf/signer-p12');

  // Self-signed RSA-2048 certificate generated on-device. The private
  // key never leaves browser memory and is not stored.
  const keys = forge.pki.rsa.generateKeyPair(2048);
  const cert = forge.pki.createCertificate();
  cert.publicKey = keys.publicKey;
  cert.serialNumber = '01';
  cert.validity.notBefore = new Date();
  cert.validity.notAfter = new Date(Date.now() + 365 * 24 * 3600 * 1000);
  const attrs = [{ name: 'commonName', value: name }];
  cert.setSubject(attrs);
  cert.setIssuer(attrs);
  cert.sign(keys.privateKey, forge.md.sha256.create());
  const passphrase = forge.random.getBytesSync(16);
  const p12Asn1 = forge.pkcs12.toPkcs12Asn1(keys.privateKey, cert, passphrase, {
    algorithm: '3des',
  });
  const p12Der = forge.asn1.toDer(p12Asn1).getBytes();
  const p12Bytes = Uint8Array.from(p12Der, (c: string) => c.charCodeAt(0));

  const doc = await PDFDocument.load(bytes);
  pdflibAddPlaceholder({
    pdfDoc: doc,
    reason: opts.reason.trim() || 'Document signed',
    name,
    location: opts.location.trim() || '',
    contactInfo: '',
    widgetRect: [0, 0, 0, 0],
  });
  const withPlaceholder = await doc.save({ useObjectStreams: false });
  const signed = await new SignPdf().sign(
    Buffer.from(withPlaceholder),
    new P12Signer(p12Bytes, { passphrase }),
  );
  return new Uint8Array(signed);
}
