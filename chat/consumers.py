import json
from channels.generic.websocket import AsyncWebsocketConsumer

class ChatConsumer(AsyncWebsocketConsumer):
    async def connect(self):
        self.room_group_name = 'chat_room'
        self.username = None

        # Join room group
        await self.channel_layer.group_add(
            self.room_group_name,
            self.channel_name
        )

        await self.accept()

    async def disconnect(self, close_code):
        if self.username:
            # Broadcast leave message
            await self.channel_layer.group_send(
                self.room_group_name,
                {
                    'type': 'chat_message',
                    'message': f"{self.username} left the chat",
                    'username': 'System',
                    'msg_type': 'system'
                }
            )

        # Leave room group
        await self.channel_layer.group_discard(
            self.room_group_name,
            self.channel_name
        )

    # Receive message from WebSocket
    async def receive(self, text_data):
        text_data_json = json.loads(text_data)
        message = text_data_json.get('message', '')
        username = text_data_json.get('username')
        msg_type = text_data_json.get('type', 'chat_message')
        
        # File payload properties
        file_data = text_data_json.get('file_data', None)
        file_name = text_data_json.get('file_name', None)
        file_type = text_data_json.get('file_type', None)

        if msg_type == 'join':
            self.username = username
            message = f"{self.username} joined the chat"
            username = 'System'
            msg_type = 'system'

        # Send message to room group
        await self.channel_layer.group_send(
            self.room_group_name,
            {
                'type': 'chat_message',
                'message': message,
                'username': username,
                'msg_type': msg_type,
                'file_data': file_data,
                'file_name': file_name,
                'file_type': file_type
            }
        )

    # Receive message from room group
    async def chat_message(self, event):
        message = event.get('message')
        username = event.get('username')
        msg_type = event.get('msg_type', 'chat_message')
        
        file_data = event.get('file_data')
        file_name = event.get('file_name')
        file_type = event.get('file_type')

        # Send message to WebSocket
        await self.send(text_data=json.dumps({
            'message': message,
            'username': username,
            'type': msg_type,
            'file_data': file_data,
            'file_name': file_name,
            'file_type': file_type
        }))
