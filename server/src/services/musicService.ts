import { Client } from "@rootsdk/server-app"
import { MusicServiceBase } from "@craude/gen-server"
import { AddMusicaRequest } from "@craude/gen-shared"

const fila: string[] = []

export class MusicService extends MusicServiceBase {
    async addMusica(request: AddMusicaRequest): Promise<void> {
        fila.push(request.url)
        this.broadcastFilaAtualizada({urls: fila}, "all")
        }
    }

export const musicService = new MusicService()